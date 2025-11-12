"""
Model Service (model_v24)
=========================

This module documents how the current model assets are loaded for inference and
highlights the pieces that must be added if we later introduce an online
feedback → reinforcement-learning (RL) pipeline.

At the moment the project ships only pre-trained artifacts that are consumed by
`datagather_service`.  There is **no** live training or RL loop.  The classes
below exist purely as reference scaffolding so that contributors know where to
plug additional functionality in the future.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from pathlib import Path
from typing import Any, Dict, List, Optional
import json
import uuid
from datetime import datetime, timezone
import logging


@dataclass(frozen=True)
class ModelArtifacts:
    """Locations of the bundled model assets used for inference."""

    root: Path = Path(__file__).resolve().parent / "model_v24"
    config_file: Path = root / "config.json"
    torch_model_bin: Path = root / "pytorch_model.bin"
    torch_model_safetensors: Path = root / "model.safetensors"
    tokenizer_json: Path = root / "tokenizer.json"
    tokenizer_config: Path = root / "tokenizer_config.json"
    special_tokens_map: Path = root / "special_tokens_map.json"
    label_mapping: Path = root / "label_mapping.json"
    label_embeddings: Path = root / "label_embeddings.pkl"
    classifier: Path = root / "classifier.pkl"


class ModelV24Inference:
    """
    Thin wrapper describing how the current assets are intended to be consumed.

    The actual inference code lives inside `datagather_service/app/main.py`,
    where the tokenizer, transformer backbone, and scikit-learn classifier are
    loaded and executed on GPU.  We keep this class as documentation so that
    contributors know which artifacts must be present.
    """

    def __init__(self, artifacts: ModelArtifacts | None = None) -> None:
        self.artifacts = artifacts or ModelArtifacts()

    def load(self) -> Dict[str, Path]:
        """
        Return all relevant asset paths.

        The fast-api service reads these paths and performs the actual loading.
        """

        if not self.artifacts.root.exists():
            raise FileNotFoundError(
                f"Model root missing: {self.artifacts.root}. "
                "Ensure that model_v24 assets are downloaded."
            )

        return {
            "config": self.artifacts.config_file,
            "model_bin": self.artifacts.torch_model_bin,
            "model_safetensors": self.artifacts.torch_model_safetensors,
            "tokenizer": self.artifacts.tokenizer_json,
            "tokenizer_config": self.artifacts.tokenizer_config,
            "special_tokens_map": self.artifacts.special_tokens_map,
            "label_mapping": self.artifacts.label_mapping,
            "label_embeddings": self.artifacts.label_embeddings,
            "classifier": self.artifacts.classifier,
        }


class ReinforcementLearningPipeline:
    """
    Lightweight scaffold for an online-learning pipeline.

    It accepts feedback events and stores them on disk so that a future
    training/RL job can consume them.  The expensive parts (actual RL update,
    checkpoint publishing) are intentionally left unimplemented, but their
    method signatures are provided to show where the logic should live.
    """

    def __init__(self, artifacts: ModelArtifacts | None = None, *, name: str = "model_v24") -> None:
        self.artifacts = artifacts or ModelArtifacts()
        self.name = name
        self.logger = logging.getLogger(f"{__name__}.{self.__class__.__name__}")
        self.feedback_dir: Path = self.artifacts.root / "feedback"
        self.feedback_file: Path = self.feedback_dir / "feedback_events.jsonl"
        self.feedback_dir.mkdir(parents=True, exist_ok=True)

    def collect_feedback(self, payload: Dict[str, Any]) -> Path:
        """
        Persist a single feedback event to disk so that offline/online training
        jobs can read it later.  Returns the file path where the event was
        appended.
        """

        event = {
            "id": str(uuid.uuid4()),
            "model_name": self.name,
            "timestamp": datetime.now(timezone.utc).isoformat(),
            **payload,
        }

        with self.feedback_file.open("a", encoding="utf-8") as fp:
            fp.write(json.dumps(event, ensure_ascii=False) + "\n")

        self.logger.info(
            "Stored feedback for RL pipeline at %s (fields: %s)",
            self.feedback_file,
            ", ".join(sorted(payload.keys())),
        )
        return self.feedback_file

    def build_experience_batch(self, limit: int = 128) -> List[Dict[str, Any]]:
        """
        Load the most recent feedback events.  This can serve as an input to an
        experience replay buffer or any other learning routine.
        """

        if not self.feedback_file.exists():
            return []

        batch: List[Dict[str, Any]] = []
        with self.feedback_file.open("r", encoding="utf-8") as fp:
            for line in fp.readlines()[-limit:]:
                try:
                    batch.append(json.loads(line))
                except json.JSONDecodeError:
                    self.logger.warning("Skipping malformed feedback record: %s", line)
        return batch

    def update_policy(self) -> None:
        raise NotImplementedError(
            "Policy update loop is not implemented. Use collected feedback to train and save new weights."
        )

    def publish_checkpoint(self) -> Optional[Path]:
        raise NotImplementedError(
            "Model registry / deployment is not implemented. "
            "Return a Path to the published checkpoint once implemented."
        )


__all__ = [
    "ModelArtifacts",
    "ModelV24Inference",
    "ReinforcementLearningPipeline",
]


