'use server';

import type { ProjectMeta, AnalysisScope, LciItem } from '@/lib/types';

// Base API configuration for microservice integration
const API_BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:8080/api';

interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

// Generic API call wrapper for microservice communication
async function apiCall<T = any>(
  endpoint: string,
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' = 'POST',
  data?: any
): Promise<ApiResponse<T>> {
  try {
<<<<<<< HEAD
    // Mock implementation - will be replaced with actual API calls
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log(`[API] ${method} ${API_BASE_URL}${endpoint}`, data);

    // TODO: Replace with actual fetch call to microservice
    /*
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getAuthToken()}`, // TODO: Implement auth
      },
      body: data ? JSON.stringify(data) : undefined,
    })
    
    if (!response.ok) {
      throw new Error(`API call failed: ${response.statusText}`)
    }
    
    return await response.json()
    */

    return {
      success: true,
      message: 'Mock API call successful',
      data: { id: `mock-${Date.now()}` } as T,
=======
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080';
    const url = `${API_BASE_URL}${endpoint}`;
    
    console.log(`[API] ${method} ${url}`, data);

    const response = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        // TODO: Add authentication header when auth is implemented
        // 'Authorization': `Bearer ${getAuthToken()}`,
      },
      body: data ? JSON.stringify(data) : undefined,
    });
    
    if (!response.ok) {
      throw new Error(`API call failed: ${response.status} ${response.statusText}`);
    }
    
    const result = await response.json();
    return {
      success: true,
      message: 'API call successful',
      data: result,
>>>>>>> b22a8e6db77f171aa2ed5e811dd9c2716fd523c6
    };
  } catch (error) {
    console.error(`[API ERROR] ${endpoint}:`, error);
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Unknown API error',
    };
  }
}

// Project Management Service Actions
export async function createProject(projectData: Partial<ProjectMeta>) {
  console.log('[ACTION] Creating new project:', projectData);
  return await apiCall('/projects', 'POST', projectData);
}

export async function getProject(projectId: string) {
  console.log('[ACTION] Fetching project:', projectId);
  return await apiCall(`/projects/${projectId}`, 'GET');
}

export async function updateProject(
  projectId: string,
  projectData: Partial<ProjectMeta>
) {
  console.log('[ACTION] Updating project:', projectId, projectData);
  return await apiCall(`/projects/${projectId}`, 'PUT', projectData);
}

// Scope Service Actions
export async function saveScope(
  projectId: string,
  formData: ProjectMeta & AnalysisScope
) {
  console.log('[ACTION] Saving scope for project:', projectId, formData);

  // Split data for different microservices
  const projectMeta = {
    projectName: formData.projectName,
    reason: formData.reason,
    owner: formData.owner,
    period: formData.period,
    unit: formData.unit,
    productName: formData.productName,
    majorFunction: formData.majorFunction,
    secondaryFunction: formData.secondaryFunction,
    productClass: formData.productClass,
    productFeatures: formData.productFeatures,
    packaging: formData.packaging,
  };

  const analysisScope = {
    lifecycle: formData.lifecycle,
    processOverview: formData.processOverview,
    dataQuality: formData.dataQuality,
    exclusions: formData.exclusions,
    assumptions: formData.assumptions,
    methodSet: formData.methodSet,
    summary: formData.summary,
  };

  // Call multiple microservices
  const [projectResult, scopeResult] = await Promise.all([
    apiCall(`/projects/${projectId}/meta`, 'PUT', projectMeta),
    apiCall(`/projects/${projectId}/scope`, 'PUT', analysisScope),
  ]);

  if (!projectResult.success || !scopeResult.success) {
    return {
      success: false,
      message: 'Failed to save some data',
      error: `Project: ${projectResult.message}, Scope: ${scopeResult.message}`,
    };
  }

  return {
    success: true,
    message: 'Scope and project metadata saved successfully',
  };
}

// LCI Service Actions
export async function saveLci(projectId: string, items: LciItem[]) {
  console.log('[ACTION] Saving LCI items for project:', projectId, items);
  return await apiCall(`/projects/${projectId}/lci`, 'PUT', { items });
}

export async function getLciData(projectId: string) {
  console.log('[ACTION] Fetching LCI data for project:', projectId);
  return await apiCall(`/projects/${projectId}/lci`, 'GET');
}

export async function validateLciData(projectId: string) {
  console.log('[ACTION] Validating LCI data for project:', projectId);
  return await apiCall(`/projects/${projectId}/lci/validate`, 'POST');
}

// LCIA Service Actions
export async function startLciaRun(
  projectId: string,
  config: { method: string; categories: string[] }
) {
  console.log('[ACTION] Starting LCIA run for project:', projectId, config);

  const result = await apiCall(`/projects/${projectId}/lcia/run`, 'POST', {
    methodSet: config.method,
    categories: config.categories,
    timestamp: new Date().toISOString(),
  });

  if (result.success) {
    return {
      success: true,
      data: { runId: result.data?.runId || `run-${Date.now()}` },
      message: 'LCIA calculation started',
    };
  }

  return result;
}

export async function getLciaResults(projectId: string, runId?: string) {
  console.log('[ACTION] Fetching LCIA results for project:', projectId, runId);
  const endpoint = runId
    ? `/projects/${projectId}/lcia/results/${runId}`
    : `/projects/${projectId}/lcia/results/latest`;
  return await apiCall(endpoint, 'GET');
}

export async function getLciaHistory(projectId: string) {
  console.log('[ACTION] Fetching LCIA run history for project:', projectId);
  return await apiCall(`/projects/${projectId}/lcia/history`, 'GET');
}

// Report Service Actions
export async function requestReport(
  projectId: string,
  format: 'pdf' | 'docx' | 'html' = 'pdf'
): Promise<
  | {
      success: true;
      reportUrl: string;
      reportId: string;
      message: string;
    }
  | ApiResponse<any>
> {
  console.log('[ACTION] Generating report for project:', projectId, format);

  const result = await apiCall(
    `/projects/${projectId}/report/generate`,
    'POST',
    {
      format,
      timestamp: new Date().toISOString(),
      includeCharts: true,
      includeTables: true,
    }
  );

  if (result.success) {
    return {
      success: true,
      reportUrl: result.data?.reportUrl || `/reports/${projectId}.${format}`,
      reportId: result.data?.reportId || `report-${Date.now()}`,
      message: 'Report generated successfully',
    };
  }

  return result;
}

export async function getReportStatus(reportId: string) {
  console.log('[ACTION] Checking report status:', reportId);
  return await apiCall(`/reports/${reportId}/status`, 'GET');
}

// File Upload Service Actions
export async function uploadProcessDiagram(projectId: string, file: File) {
  console.log(
    '[ACTION] Uploading process diagram for project:',
    projectId,
    file.name
  );

  // TODO: Implement actual file upload to file service
  const formData = new FormData();
  formData.append('file', file);
  formData.append('projectId', projectId);
  formData.append('type', 'process-diagram');

  return await apiCall(`/files/upload/process-diagram`, 'POST', {
    fileName: file.name,
    fileSize: file.size,
    mimeType: file.type,
    projectId,
  });
}

<<<<<<< HEAD
// Data Quality Service Actions
export async function validateDataQuality(projectId: string) {
  console.log('[ACTION] Validating data quality for project:', projectId);
  return await apiCall(`/projects/${projectId}/quality/validate`, 'POST');
}

export async function getDataQualityReport(projectId: string) {
  console.log('[ACTION] Getting data quality report for project:', projectId);
  return await apiCall(`/projects/${projectId}/quality/report`, 'GET');
}
=======
// Data Classification Service Actions
export async function classifyData(
  data: Array<{
    로트번호: number;
    생산수량: number;
    투입일: string;
    종료일: string;
    공정: string;
    투입물명: string;
    수량: number;
    단위: string;
    주문처명?: string;
    오더번호?: string;
    source_table: 'input_data' | 'output_data';
    source_id: number;
  }>,
  classification: '연료' | '유틸리티' | '폐기물' | '공정 생산품'
) {
  console.log('[ACTION] Classifying data:', { data, classification });
  return await apiCall('/api/datagather/classify-data', 'POST', {
    classification,
    data
  });
}

export async function getClassifiedData() {
  console.log('[ACTION] Fetching classified data');
  return await apiCall('/api/datagather/classified-data', 'GET');
}

export async function deleteClassification(sourceId: number, sourceTable: 'input_data' | 'output_data') {
  console.log('[ACTION] Deleting classification:', { sourceId, sourceTable });
  return await apiCall('/api/datagather/delete-classification', 'DELETE', {
    source_id: sourceId,
    source_table: sourceTable
  });
}

export async function getInputData() {
  console.log('[ACTION] Fetching input data');
  return await apiCall('/api/datagather/input-data', 'GET');
}

export async function getOutputData() {
  console.log('[ACTION] Fetching output data');
  return await apiCall('/api/datagather/output-data', 'GET');
}

export async function getProcessData() {
  console.log('[ACTION] Fetching process data');
  return await apiCall('/api/datagather/process-data', 'GET');
}

export async function getTransportData() {
  console.log('[ACTION] Fetching transport data');
  return await apiCall('/api/datagather/transport-data', 'GET');
}

// Hugging Face Model API Actions
export async function classifyMaterialWithHF(materialName: string) {
  console.log('[ACTION] Classifying material with Hugging Face:', materialName);
  
  try {
    const HF_API_URL = process.env.NEXT_PUBLIC_HUGGINGFACE_API_URL || 'https://api-inference.huggingface.co/models';
    const HF_MODEL_NAME = process.env.NEXT_PUBLIC_HUGGINGFACE_MODEL_NAME || 'your-model-name-here';
    const HF_API_TOKEN = process.env.NEXT_PUBLIC_HUGGINGFACE_API_TOKEN || 'your-huggingface-token-here';
    
    const url = `${HF_API_URL}/${HF_MODEL_NAME}`;
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${HF_API_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        inputs: materialName,
        parameters: {
          return_all_scores: true,
          max_length: 512
        }
      }),
    });
    
    if (!response.ok) {
      throw new Error(`Hugging Face API call failed: ${response.status} ${response.statusText}`);
    }
    
    const result = await response.json();
    
    // Hugging Face 응답을 분류 결과로 변환
    let classification = '미분류';
    if (Array.isArray(result) && result.length > 0) {
      // 가장 높은 점수의 라벨을 선택
      const topResult = result[0];
      if (topResult.label) {
        // 라벨을 한국어 분류로 매핑
        const labelMapping: { [key: string]: string } = {
          'fuel': '연료',
          'utility': '유틸리티', 
          'waste': '폐기물',
          'product': '공정 생산품',
          'material': '원료',
          'chemical': '화학물질'
        };
        classification = labelMapping[topResult.label.toLowerCase()] || '미분류';
      }
    }
    
    return {
      success: true,
      message: 'Material classification completed',
      data: {
        materialName,
        classification,
        confidence: result[0]?.score || 0,
        rawResult: result
      }
    };
  } catch (error) {
    console.error('[HF API ERROR] Material classification failed:', error);
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Hugging Face API error',
      data: {
        materialName,
        classification: '미분류',
        confidence: 0,
        error: error instanceof Error ? error.message : 'Unknown error'
      }
    };
  }
}

export async function batchClassifyMaterials(materialNames: string[]) {
  console.log('[ACTION] Batch classifying materials with Hugging Face:', materialNames);
  
  try {
    // 병렬로 모든 물질명을 분류
    const results = await Promise.all(
      materialNames.map(materialName => classifyMaterialWithHF(materialName))
    );
    
    return {
      success: true,
      message: 'Batch material classification completed',
      data: results.map(result => result.data)
    };
  } catch (error) {
    console.error('[HF API ERROR] Batch classification failed:', error);
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Batch classification error',
    };
  }
}

// Data Quality Service Actions
>>>>>>> b22a8e6db77f171aa2ed5e811dd9c2716fd523c6
