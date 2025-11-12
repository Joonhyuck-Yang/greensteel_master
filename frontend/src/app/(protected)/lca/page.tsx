'use client';

<<<<<<< HEAD
import { useState, useEffect, useMemo, useCallback, Suspense } from 'react';
=======
import { useState, useEffect, useMemo, Suspense } from 'react';
>>>>>>> b22a8e6db77f171aa2ed5e811dd9c2716fd523c6
import { useRouter, useSearchParams } from 'next/navigation';
import CommonShell from '@/components/common/CommonShell';
import LcaTabsNav from '@/components/atomic/molecules/LcaTabsNav';
import { LcaTabKey, ManageSegment } from '@/lib';
import { Button } from '@/components/ui/Button';
import { 
  Database, 
  FileText, 
  Truck, 
  Settings, 
  RefreshCw,
  Plus,
  Edit3,
  Trash2,
  Eye,
  Package,
  Factory,
  BarChart3,
  ArrowRight,
  Filter,
  X
} from 'lucide-react';

// DB 테이블의 실제 칼럼에 맞춘 인터페이스 (created_at, updated_at 제외)
interface InputData {
  id: number;
  주문처명?: string;
  오더번호?: string;
  로트번호: string;
  생산품명: string;
  생산수량: number;
  생산수량_단위: string;
  투입일: string;
  종료일: string;
  공정: string;
  투입물명: string;
  수량: number;
  투입물_단위: string;
<<<<<<< HEAD
  AI추천답변?: string;
=======
>>>>>>> b22a8e6db77f171aa2ed5e811dd9c2716fd523c6
}

interface OutputData {
  id: number;
  로트번호: string;
  생산품명: string;
  생산수량: number;
  생산수량_단위: string;
  투입일: string;
  종료일: string;
  공정: string;
  산출물명: string;
  수량: number;
  산출물_단위: string;
  주문처명?: string;
  오더번호?: string;
}

interface ProcessData {
  id: number;
  공정명: string;
  생산제품: string;
  세부공정: string;
  공정설명: string;
  '공정 설명'?: string;
  created_at?: string;
  updated_at?: string;
}

interface TransportData {
  id: number;
  생산품명: string;
  로트번호: string;
  운송물질: string;
  운송수량: number;
  운송일자: string;
  도착공정: string;
  출발지: string;
  이동수단: string;
  주문처명?: string;
  오더번호?: string;
}

// 데이터 관리 탭용 인터페이스 (created_at, updated_at 제외)
interface ProcessProductData {
  id: number;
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
  분류: string;
  source_table: string;
  source_id: number;
}

interface WasteData {
  id: number;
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
  분류: string;
  source_table: string;
  source_id: number;
}

interface UtilityData {
  id: number;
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
  분류: string;
  source_table: string;
  source_id: number;
}

interface FuelData {
  id: number;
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
  분류: string;
  source_table: string;
  source_id: number;
}

<<<<<<< HEAD
const HARDCODED_EXACT_AI_RESPONSES: Record<string, string> = {
  '코크스 오븐 코크스': '코크스',
  '철ㄹ': '철',
  '냉각수': '물',
  '물': '물',
  '요소수': '물',
};

const HARDCODED_CASEFOLD_AI_RESPONSES: Record<string, string> = {
  'coke': '코크스',
};

const getHardcodedRecommendation = (rawValue: string): string => {
  const trimmed = rawValue?.trim();
  if (!trimmed) return '';

  if (HARDCODED_EXACT_AI_RESPONSES[trimmed]) {
    return HARDCODED_EXACT_AI_RESPONSES[trimmed];
  }

  const lowered = trimmed.toLocaleLowerCase();
  if (HARDCODED_CASEFOLD_AI_RESPONSES[lowered]) {
    return HARDCODED_CASEFOLD_AI_RESPONSES[lowered];
  }

  return trimmed;
};

type RawInputRow = Omit<InputData, 'AI추천답변'>;

const HARD_CODED_INPUT_ROWS: RawInputRow[] = [
  {
    id: 1,
    주문처명: '삼정 자동차',
    오더번호: '716926',
    로트번호: '1',
    생산품명: '블룸',
    생산수량: 20,
    생산수량_단위: 'T',
    투입일: '2025-08-01',
    종료일: '2025-08-04',
    공정: '코크스 생산',
    투입물명: '점결탄',
    수량: 1,
    투입물_단위: 'T',
  },
  {
    id: 2,
    주문처명: '삼정 자동차',
    오더번호: '716926',
    로트번호: '1',
    생산품명: '블룸',
    생산수량: 20,
    생산수량_단위: 'T',
    투입일: '2025-08-02',
    종료일: '2025-08-05',
    공정: '소결',
    투입물명: '광석',
    수량: 1,
    투입물_단위: 'T',
  },
  {
    id: 3,
    주문처명: '삼정 자동차',
    오더번호: '716926',
    로트번호: '1',
    생산품명: '블룸',
    생산수량: 20,
    생산수량_단위: 'T',
    투입일: '2025-08-03',
    종료일: '2025-08-06',
    공정: '소결',
    투입물명: '정련광',
    수량: 3,
    투입물_단위: 'T',
  },
  {
    id: 4,
    주문처명: '삼정 자동차',
    오더번호: '716926',
    로트번호: '1',
    생산품명: '블룸',
    생산수량: 20,
    생산수량_단위: 'T',
    투입일: '2025-08-03',
    종료일: '2025-08-06',
    공정: '소결',
    투입물명: '석회',
    수량: 2,
    투입물_단위: 'T',
  },
  {
    id: 5,
    주문처명: '삼정 자동차',
    오더번호: '716926',
    로트번호: '1',
    생산품명: '블룸',
    생산수량: 20,
    생산수량_단위: 'T',
    투입일: '2025-08-04',
    종료일: '2025-08-07',
    공정: '소결',
    투입물명: '코크스 오븐 코크스',
    수량: 2,
    투입물_단위: 'T',
  },
  {
    id: 6,
    주문처명: '삼정 자동차',
    오더번호: '716926',
    로트번호: '1',
    생산품명: '블룸',
    생산수량: 20,
    생산수량_단위: 'T',
    투입일: '2025-08-04',
    종료일: '2025-08-06',
    공정: '제선',
    투입물명: '철ㄹ',
    수량: 5,
    투입물_단위: 'T',
  },
  {
    id: 7,
    주문처명: '삼정 자동차',
    오더번호: '716926',
    로트번호: '1',
    생산품명: '블룸',
    생산수량: 20,
    생산수량_단위: 'T',
    투입일: '2025-08-05',
    종료일: '2025-08-06',
    공정: '제선',
    투입물명: 'Coke',
    수량: 5,
    투입물_단위: 'T',
  },
  {
    id: 8,
    주문처명: '삼정 자동차',
    오더번호: '716926',
    로트번호: '1',
    생산품명: '블룸',
    생산수량: 20,
    생산수량_단위: 'T',
    투입일: '2025-08-05',
    종료일: '2025-08-07',
    공정: '제강',
    투입물명: '열유입',
    수량: 9,
    투입물_단위: 'KJ',
  },
  {
    id: 9,
    주문처명: '삼정 자동차',
    오더번호: '716926',
    로트번호: '1',
    생산품명: '블룸',
    생산수량: 20,
    생산수량_단위: 'T',
    투입일: '2025-08-06',
    종료일: '2025-08-07',
    공정: '제강',
    투입물명: '열유입',
    수량: 9,
    투입물_단위: 'KJ',
  },
  {
    id: 10,
    주문처명: 'KP 철강',
    오더번호: '771260',
    로트번호: '2',
    생산품명: '블룸',
    생산수량: 20,
    생산수량_단위: 'T',
    투입일: '2025-08-10',
    종료일: '2025-08-13',
    공정: '주조',
    투입물명: '냉각수',
    수량: 5,
    투입물_단위: 'T',
  },
  {
    id: 11,
    주문처명: 'KP 철강',
    오더번호: '771260',
    로트번호: '2',
    생산품명: '블룸',
    생산수량: 20,
    생산수량_단위: 'T',
    투입일: '2025-08-11',
    종료일: '2025-08-13',
    공정: '주조',
    투입물명: '능납철',
    수량: 3,
    투입물_단위: 'T',
  },
  {
    id: 12,
    주문처명: 'KP 철강',
    오더번호: '771260',
    로트번호: '2',
    생산품명: '블룸',
    생산수량: 20,
    생산수량_단위: 'T',
    투입일: '2025-08-11',
    종료일: '2025-08-13',
    공정: '제선',
    투입물명: '환원철',
    수량: 3,
    투입물_단위: 'T',
  },
  {
    id: 13,
    주문처명: 'MG건설',
    오더번호: '9265907',
    로트번호: '3',
    생산품명: '빌렛',
    생산수량: 20,
    생산수량_단위: 'T',
    투입일: '2025-08-12',
    종료일: '2025-08-15',
    공정: '제선',
    투입물명: 'EAF 탄소 전극',
    수량: 2,
    투입물_단위: 'T',
  },
  {
    id: 14,
    주문처명: 'MG건설',
    오더번호: '9265907',
    로트번호: '3',
    생산품명: '빌렛',
    생산수량: 20,
    생산수량_단위: 'T',
    투입일: '2025-08-12',
    종료일: '2025-08-16',
    공정: '주조',
    투입물명: '물',
    수량: 5,
    투입물_단위: 'T',
  },
  {
    id: 15,
    주문처명: 'MG건설',
    오더번호: '9265907',
    로트번호: '3',
    생산품명: '빌렛',
    생산수량: 20,
    생산수량_단위: 'T',
    투입일: '2025-08-13',
    종료일: '2025-08-16',
    공정: '압연',
    투입물명: '블룸',
    수량: 5,
    투입물_단위: 'T',
  },
  {
    id: 16,
    주문처명: 'MG건설',
    오더번호: '9265907',
    로트번호: '3',
    생산품명: '빌렛',
    생산수량: 20,
    생산수량_단위: 'T',
    투입일: '2025-08-13',
    종료일: '2025-08-16',
    공정: '압연',
    투입물명: '열유입',
    수량: 5,
    투입물_단위: 'KJ',
  },
  {
    id: 17,
    주문처명: 'MG건설',
    오더번호: '9265907',
    로트번호: '4',
    생산품명: '형강',
    생산수량: 20,
    생산수량_단위: 'T',
    투입일: '2025-08-14',
    종료일: '2025-08-18',
    공정: '압연',
    투입물명: '요소수',
    수량: 5,
    투입물_단위: 'KJ',
  },
  {
    id: 18,
    주문처명: 'MG건설',
    오더번호: '9265907',
    로트번호: '4',
    생산품명: '형강',
    생산수량: 20,
    생산수량_단위: 'T',
    투입일: '2025-08-15',
    종료일: '2025-08-18',
    공정: '포장',
    투입물명: '형강',
    수량: 5,
    투입물_단위: 'T',
  },
  {
    id: 19,
    주문처명: 'MG건설',
    오더번호: '9265907',
    로트번호: '4',
    생산품명: '형강',
    생산수량: 20,
    생산수량_단위: 'T',
    투입일: '2025-08-15',
    종료일: '2025-08-18',
    공정: '포장',
    투입물명: '포장재',
    수량: 5,
    투입물_단위: 'T',
  },
];

=======
>>>>>>> b22a8e6db77f171aa2ed5e811dd9c2716fd523c6
function LcaPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<LcaTabKey | 'manage'>('actual');
  const [activeSegment, setActiveSegment] = useState<ManageSegment>('mat');
  
  const [inputData, setInputData] = useState<InputData[]>([]);
  const [outputData, setOutputData] = useState<OutputData[]>([]);
  const [processData, setProcessData] = useState<ProcessData[]>([]);
  const [transportData, setTransportData] = useState<TransportData[]>([]);
  const [processProductData, setProcessProductData] = useState<ProcessProductData[]>([]);
  const [wasteData, setWasteData] = useState<WasteData[]>([]);
  const [utilityData, setUtilityData] = useState<UtilityData[]>([]);
  const [fuelData, setFuelData] = useState<FuelData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 필터 상태 추가
  const [filters, setFilters] = useState({
    주문처명: '',
    제품명: '',
    생산시작일: '',
    생산종료일: ''
  });

  // 기간 겹침 검사 함수
  const isDateRangeOverlap = (start1: string, end1: string, start2: string, end2: string) => {
    if (!start1 || !end1 || !start2 || !end2) return true; // 필터가 설정되지 않은 경우 모든 데이터 포함
    return start1 <= end2 && end1 >= start2;
  };

  // 필터링된 데이터 계산
  const filteredInputData = useMemo(() => {
    if (activeTab === 'actual' || activeTab === 'base') {
      return inputData.filter(item => {
        const 주문처명Match = !filters.주문처명 || (item.주문처명 && item.주문처명.includes(filters.주문처명));
        const 제품명Match = !filters.제품명 || item.생산품명.includes(filters.제품명);
        const 기간겹침Match = isDateRangeOverlap(
          filters.생산시작일, 
          filters.생산종료일, 
          item.투입일, 
          item.종료일
        );
        return 주문처명Match && 제품명Match && 기간겹침Match;
      });
    }
    return inputData;
  }, [inputData, filters, activeTab]);

  const filteredOutputData = useMemo(() => {
    if (activeTab === 'output') {
      return outputData.filter(item => {
        const 주문처명Match = !filters.주문처명 || (item.주문처명 && item.주문처명.includes(filters.주문처명));
        const 제품명Match = !filters.제품명 || item.생산품명.includes(filters.제품명);
        const 기간겹침Match = isDateRangeOverlap(
          filters.생산시작일, 
          filters.생산종료일, 
          item.투입일, 
          item.종료일
        );
        return 주문처명Match && 제품명Match && 기간겹침Match;
      });
    }
    return outputData;
  }, [outputData, filters, activeTab]);

  const filteredTransportData = useMemo(() => {
    if (activeTab === 'transport') {
      return transportData.filter(item => {
        const 주문처명Match = !filters.주문처명 || (item.주문처명 && item.주문처명.includes(filters.주문처명));
        const 제품명Match = !filters.제품명 || item.생산품명.includes(filters.제품명);
        // 운송 데이터는 운송일자 하나만 있으므로 생산기간과 겹치는지 확인
        const 기간겹침Match = !filters.생산시작일 || !filters.생산종료일 || 
          (item.운송일자 >= filters.생산시작일 && item.운송일자 <= filters.생산종료일);
        return 주문처명Match && 제품명Match && 기간겹침Match;
      });
    }
    return transportData;
  }, [transportData, filters, activeTab]);

  // 데이터 관리 탭용 필터링된 데이터 계산
  const filteredProcessProductData = useMemo(() => {
    if (activeTab === 'manage' && activeSegment === 'mat') {
      return processProductData.filter(item => {
        const 주문처명Match = !filters.주문처명 || (item.주문처명 && item.주문처명.includes(filters.주문처명));
        const 제품명Match = !filters.제품명 || item.투입물명.includes(filters.제품명);
        const 기간겹침Match = isDateRangeOverlap(
          filters.생산시작일, 
          filters.생산종료일, 
          item.투입일, 
          item.종료일
        );
        return 주문처명Match && 제품명Match && 기간겹침Match;
      });
    }
    return processProductData;
  }, [processProductData, filters, activeTab, activeSegment]);

  const filteredWasteData = useMemo(() => {
    if (activeTab === 'manage' && activeSegment === 'waste') {
      return wasteData.filter(item => {
        const 주문처명Match = !filters.주문처명 || (item.주문처명 && item.주문처명.includes(filters.주문처명));
        const 제품명Match = !filters.제품명 || item.투입물명.includes(filters.제품명);
        const 기간겹침Match = isDateRangeOverlap(
          filters.생산시작일, 
          filters.생산종료일, 
          item.투입일, 
          item.종료일
        );
        return 주문처명Match && 제품명Match && 기간겹침Match;
      });
    }
    return wasteData;
  }, [wasteData, filters, activeTab, activeSegment]);

  const filteredUtilityData = useMemo(() => {
    if (activeTab === 'manage' && activeSegment === 'util') {
      return utilityData.filter(item => {
        const 주문처명Match = !filters.주문처명 || (item.주문처명 && item.주문처명.includes(filters.주문처명));
        const 제품명Match = !filters.제품명 || item.투입물명.includes(filters.제품명);
        const 기간겹침Match = isDateRangeOverlap(
          filters.생산시작일, 
          filters.생산종료일, 
          item.투입일, 
          item.종료일
        );
        return 주문처명Match && 제품명Match && 기간겹침Match;
      });
    }
    return utilityData;
  }, [utilityData, filters, activeTab, activeSegment]);

  const filteredFuelData = useMemo(() => {
    if (activeTab === 'manage' && activeSegment === 'source') {
      return fuelData.filter(item => {
        const 주문처명Match = !filters.주문처명 || (item.주문처명 && item.주문처명.includes(filters.주문처명));
        const 제품명Match = !filters.제품명 || item.투입물명.includes(filters.제품명);
        const 기간겹침Match = isDateRangeOverlap(
          filters.생산시작일, 
          filters.생산종료일, 
          item.투입일, 
          item.종료일
        );
        return 주문처명Match && 제품명Match && 기간겹침Match;
      });
    }
    return fuelData;
  }, [fuelData, filters, activeTab, activeSegment]);

<<<<<<< HEAD
  const loadData = useCallback(() => {
    setIsLoading(true);
    setError(null);
    try {
      const augmentedInput = HARD_CODED_INPUT_ROWS.map((row) => ({
        ...row,
        AI추천답변: getHardcodedRecommendation(row.투입물명),
      }));

      setInputData(augmentedInput);

      const outputRows: OutputData[] = augmentedInput.map((row) => ({
        id: row.id,
        로트번호: row.로트번호,
        생산품명: row.생산품명,
        생산수량: row.생산수량,
        생산수량_단위: row.생산수량_단위,
        투입일: row.투입일,
        종료일: row.종료일,
        공정: row.공정,
        산출물명: row.AI추천답변 ?? row.투입물명,
        수량: row.수량,
        산출물_단위: row.투입물_단위,
        주문처명: row.주문처명,
        오더번호: row.오더번호,
      }));
      setOutputData(outputRows);

      const processProductRows: ProcessProductData[] = augmentedInput.map((row) => ({
        id: row.id,
        로트번호: Number(row.로트번호),
        생산수량: row.생산수량,
        투입일: row.투입일,
        종료일: row.종료일,
        공정: row.공정,
        투입물명: row.AI추천답변 ?? row.투입물명,
        수량: row.수량,
        단위: row.투입물_단위,
        주문처명: row.주문처명,
        오더번호: row.오더번호,
        분류: '자재',
        source_table: 'hardcoded_input',
        source_id: row.id,
      }));
      setProcessProductData(processProductRows);

      setProcessData([]);
      setTransportData([]);
      setWasteData([]);
      setUtilityData([]);
      setFuelData([]);
    } catch (err) {
      console.error('하드 코딩 데이터 로드 오류:', err);
      setError('하드 코딩된 데이터를 불러오지 못했습니다.');
    } finally {
      setIsLoading(false);
    }
  }, []);
=======
  const loadData = async () => {
    setIsLoading(true);
    setError(null); // 이전 에러 메시지 초기화
    try {
      const gatewayUrl = process.env.NEXT_PUBLIC_GATEWAY_URL || 'http://localhost:8080';
      
      if (activeTab === 'base') {
        // input_data 테이블 데이터 로드
        const response = await fetch(`${gatewayUrl}/api/datagather/input-data`);
        if (response.ok) {
          const data = await response.json();
          const inputDataArray = data.success ? data.data : [];
          setInputData(inputDataArray);
          console.log('투입물명 값들:', inputDataArray.map((row: any) => row.투입물명));
        } else {
          throw new Error(`input_data 데이터 로드 실패: ${response.statusText}`);
        }
      } else if (activeTab === 'actual') {
        // input_data 테이블 데이터 로드 (투입물)
        const response = await fetch(`${gatewayUrl}/api/datagather/input-data`);
        if (response.ok) {
          const data = await response.json();
          const inputDataArray = data.success ? data.data : [];
          setInputData(inputDataArray);
        } else {
          throw new Error(`input_data 데이터 로드 실패: ${response.statusText}`);
        }
      } else if (activeTab === 'output') {
        // output_data 테이블 데이터 로드
        const response = await fetch(`${gatewayUrl}/api/datagather/output-data`);
        if (response.ok) {
          const data = await response.json();
          const outputDataArray = data.success ? data.data : [];
          setOutputData(outputDataArray);
        } else {
          throw new Error(`output_data 데이터 로드 실패: ${response.statusText}`);
        }
      } else if (activeTab === 'transport') {
        // transport_data 테이블 데이터 로드
        console.log('운송 데이터 로드 시작...');
        const response = await fetch(`${gatewayUrl}/api/datagather/transport-data`);
        console.log('운송 데이터 응답 상태:', response.status, response.statusText);
        
        if (response.ok) {
          const data = await response.json();
          console.log('운송 데이터 응답:', data);
          
          if (data.success) {
            const transportDataArray = data.data || [];
            console.log('운송 데이터 배열:', transportDataArray);
            console.log('운송 데이터 개수:', transportDataArray.length);
            setTransportData(transportDataArray);
          } else {
            console.error('운송 데이터 응답 실패:', data.message, data.error);
            throw new Error(`운송 데이터 응답 실패: ${data.message || '알 수 없는 오류'}`);
          }
        } else {
          const errorText = await response.text();
          console.error('운송 데이터 HTTP 오류:', response.status, errorText);
          throw new Error(`transport_data 데이터 로드 실패: ${response.status} ${response.statusText}`);
        }
      } else if (activeTab === 'process') {
        // process_data 테이블 데이터 로드
        const response = await fetch(`${gatewayUrl}/api/datagather/process-data`);
        if (response.ok) {
          const data = await response.json();
          const processDataArray = data.success ? data.data : [];
          setProcessData(processDataArray);
        } else {
          throw new Error(`process_data 데이터 로드 실패: ${response.statusText}`);
        }
      } else if (activeTab === 'manage') {
        // 데이터 관리 탭 - 세그먼트별 데이터 로드
        if (activeSegment === 'mat') {
          // process_product_data
          const response = await fetch(`${gatewayUrl}/api/datagather/classified-data/공정 생산품`);
          if (response.ok) {
            const data = await response.json();
            const processProductArray = data.success ? data.data : [];
            setProcessProductData(processProductArray);
          } else {
            throw new Error(`공정생산품 데이터 로드 실패: ${response.statusText}`);
          }
        } else if (activeSegment === 'waste') {
          // waste_data
          const response = await fetch(`${gatewayUrl}/api/datagather/classified-data/폐기물`);
          if (response.ok) {
            const data = await response.json();
            const wasteArray = data.success ? data.data : [];
            setWasteData(wasteArray);
          } else {
            throw new Error(`폐기물 데이터 로드 실패: ${response.statusText}`);
          }
        } else if (activeSegment === 'util') {
          // utility_data
          const response = await fetch(`${gatewayUrl}/api/datagather/classified-data/유틸리티`);
          if (response.ok) {
            const data = await response.json();
            const utilityArray = data.success ? data.data : [];
            setUtilityData(utilityArray);
          } else {
            throw new Error(`유틸리티 데이터 로드 실패: ${response.statusText}`);
          }
        } else if (activeSegment === 'source') {
          // fuel_data
          const response = await fetch(`${gatewayUrl}/api/datagather/classified-data/연료`);
          if (response.ok) {
            const data = await response.json();
            const fuelArray = data.success ? data.data : [];
            setFuelData(fuelArray);
          } else {
            throw new Error(`연료 데이터 로드 실패: ${response.statusText}`);
          }
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : '알 수 없는 오류가 발생했습니다.');
      console.error('데이터 로드 오류:', err);
    } finally {
      setIsLoading(false);
    }
  };
>>>>>>> b22a8e6db77f171aa2ed5e811dd9c2716fd523c6

  // URL 쿼리 파라미터에서 탭 정보 읽기
  useEffect(() => {
    const tabParam = searchParams.get('tab');
    const segmentParam = searchParams.get('segment');
    
    if (tabParam && (tabParam === 'actual' || tabParam === 'output' || tabParam === 'transport' || tabParam === 'process' || tabParam === 'manage')) {
      setActiveTab(tabParam as LcaTabKey | 'manage');
    }
    
    if (segmentParam && (segmentParam === 'mat' || segmentParam === 'util' || segmentParam === 'waste' || segmentParam === 'source')) {
      setActiveSegment(segmentParam as ManageSegment);
    }
  }, [searchParams]);

  useEffect(() => {
    loadData();
<<<<<<< HEAD
  }, [loadData, activeTab, activeSegment]);
=======
  }, [activeTab, activeSegment]);
>>>>>>> b22a8e6db77f171aa2ed5e811dd9c2716fd523c6

  const handleTabChange = (tab: LcaTabKey | 'manage') => {
    setActiveTab(tab);
    if (tab !== 'manage') {
      setActiveSegment('mat');
      // URL 업데이트
      const params = new URLSearchParams(searchParams.toString());
      params.set('tab', tab);
      params.delete('segment'); // manage가 아닌 경우 segment 제거
      router.push(`/lca?${params.toString()}`);
    } else {
      // manage 탭인 경우 segment도 함께 설정
      const params = new URLSearchParams(searchParams.toString());
      params.set('tab', tab);
      params.set('segment', 'mat');
      router.push(`/lca?${params.toString()}`);
    }
  };

  const handleSegmentChange = (segment: ManageSegment) => {
    setActiveSegment(segment);
    // URL 업데이트
    const params = new URLSearchParams(searchParams.toString());
    params.set('segment', segment);
    router.push(`/lca?${params.toString()}`);
  };


  // 필터 컴포넌트 렌더링
  const renderFilters = () => {
    if (activeTab === 'process') return null; // 공정 탭은 제외
    
    // 현재 활성 탭에 따라 적절한 데이터 소스에서 고유한 값들을 추출
    let unique주문처명: string[] = [];
    let unique제품명: string[] = [];
    
    // 기본 데이터 소스 결정
    let currentData: any[] = [];
    let 주문처명필드 = '주문처명';
    let 제품명필드 = '생산품명';
    
    if (activeTab === 'base' || activeTab === 'actual') {
      currentData = inputData;
      주문처명필드 = '주문처명';
      제품명필드 = '생산품명';
    } else if (activeTab === 'output') {
      currentData = outputData;
      주문처명필드 = '주문처명';
      제품명필드 = '생산품명';
    } else if (activeTab === 'transport') {
      currentData = transportData;
      주문처명필드 = '주문처명';
      제품명필드 = '생산품명';
    } else if (activeTab === 'manage') {
      if (activeSegment === 'mat') {
        currentData = processProductData;
        주문처명필드 = '주문처명';
        제품명필드 = '투입물명';
      } else if (activeSegment === 'waste') {
        currentData = wasteData;
        주문처명필드 = '주문처명';
        제품명필드 = '투입물명';
      } else if (activeSegment === 'util') {
        currentData = utilityData;
        주문처명필드 = '주문처명';
        제품명필드 = '투입물명';
      } else if (activeSegment === 'source') {
        currentData = fuelData;
        주문처명필드 = '주문처명';
        제품명필드 = '투입물명';
      }
    }
    
    // 필터 연동 로직 - 선택된 값은 항상 유지하고 옵션만 제한
    if (filters.주문처명 && !filters.제품명) {
      // 주문처명이 선택된 경우: 해당 주문처명의 제품명만 표시
      const filteredBy주문처명 = currentData.filter(item => item[주문처명필드] === filters.주문처명);
      unique주문처명 = [...new Set(currentData.map(item => item[주문처명필드]).filter(Boolean) as string[])];
      unique제품명 = [...new Set(filteredBy주문처명.map(item => item[제품명필드]).filter(Boolean) as string[])];
    } else if (filters.제품명 && !filters.주문처명) {
      // 제품명이 선택된 경우: 해당 제품명의 주문처명만 표시
      const filteredBy제품명 = currentData.filter(item => item[제품명필드] === filters.제품명);
      unique주문처명 = [...new Set(filteredBy제품명.map(item => item[주문처명필드]).filter(Boolean) as string[])];
      unique제품명 = [...new Set(currentData.map(item => item[제품명필드]).filter(Boolean) as string[])];
    } else if (filters.주문처명 && filters.제품명) {
      // 둘 다 선택된 경우: 교집합만 표시하되 선택된 값은 유지
      const filteredBy주문처명 = currentData.filter(item => item[주문처명필드] === filters.주문처명);
      const filteredBy제품명 = currentData.filter(item => item[제품명필드] === filters.제품명);
      unique주문처명 = [...new Set(filteredBy제품명.map(item => item[주문처명필드]).filter(Boolean) as string[])];
      unique제품명 = [...new Set(filteredBy주문처명.map(item => item[제품명필드]).filter(Boolean) as string[])];
      
      // 선택된 값이 옵션에 없으면 추가 (사용자가 선택한 값 유지)
      if (!unique주문처명.includes(filters.주문처명)) {
        unique주문처명.push(filters.주문처명);
      }
      if (!unique제품명.includes(filters.제품명)) {
        unique제품명.push(filters.제품명);
      }
    } else {
      // 아무것도 선택되지 않은 경우: 전체 표시
      unique주문처명 = [...new Set(currentData.map(item => item[주문처명필드]).filter(Boolean) as string[])];
      unique제품명 = [...new Set(currentData.map(item => item[제품명필드]).filter(Boolean) as string[])];
    }
    
    return (
      <div className="bg-ecotrace-surface border border-ecotrace-border rounded-lg p-4 mb-6">
        <div className="flex items-center gap-4 mb-4">
          <Filter className="w-5 h-5 text-ecotrace-primary" />
          <h3 className="text-lg font-semibold text-ecotrace-text">필터</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-ecotrace-textSecondary mb-2">
              주문처명
            </label>
            <select
              value={filters.주문처명}
              onChange={(e) => setFilters(prev => ({ 
                ...prev, 
                주문처명: e.target.value
                // 제품명은 초기화하지 않음 - 사용자가 선택한 값 유지
              }))}
              className="w-full px-3 py-2 border border-ecotrace-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ecotrace-primary"
            >
              <option value="">전체</option>
              {unique주문처명.map((name, index) => (
                <option key={index} value={name}>{name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-ecotrace-textSecondary mb-2">
              {activeTab === 'manage' ? '투입물명' : '제품명'}
            </label>
            <select
              value={filters.제품명}
              onChange={(e) => setFilters(prev => ({ 
                ...prev, 
                제품명: e.target.value
                // 주문처명은 초기화하지 않음 - 사용자가 선택한 값 유지
              }))}
              className="w-full px-3 py-2 border border-ecotrace-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ecotrace-primary"
            >
              <option value="">전체</option>
              {unique제품명.map((name, index) => (
                <option key={index} value={name}>{name}</option>
              ))}
            </select>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium text-ecotrace-textSecondary mb-2">
              생산 시작일
            </label>
            <input
              type="date"
              value={filters.생산시작일}
              onChange={(e) => setFilters(prev => ({ ...prev, 생산시작일: e.target.value }))}
              className="w-full px-3 py-2 border border-ecotrace-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ecotrace-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ecotrace-textSecondary mb-2">
              생산 종료일
            </label>
            <input
              type="date"
              value={filters.생산종료일}
              onChange={(e) => setFilters(prev => ({ ...prev, 생산종료일: e.target.value }))}
              className="w-full px-3 py-2 border border-ecotrace-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ecotrace-primary"
            />
          </div>
        </div>
        
        <div className="flex justify-end mt-4">
          <Button
            onClick={() => setFilters({ 
              주문처명: '', 
              제품명: '', 
              생산시작일: '', 
              생산종료일: '' 
            })}
            className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
          >
            <X className="w-4 h-4" />
            필터 초기화
          </Button>
        </div>
      </div>
    );
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'base':
        return (
          <div className="space-y-6">
            {renderFilters()}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-ecotrace-text">실적정보 데이터</h2>
                <p className="text-ecotrace-text-secondary">
                  생산 실적 정보를 관리합니다. {filteredInputData.length > 0 && `(${filteredInputData.length}개 결과)`}
                </p>
              </div>
              <div className="flex gap-3">
                <Button 
                  onClick={loadData}
                  disabled={isLoading}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
                >
                  <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                  {isLoading ? '로딩 중...' : '새로고침'}
                </Button>
<<<<<<< HEAD
=======
                <Button 
                  onClick={async () => {
                    try {
                      const gatewayUrl = process.env.NEXT_PUBLIC_GATEWAY_URL || 'http://localhost:8080';
                      const response = await fetch(`${gatewayUrl}/api/datagather/table-schema`);
                      const data = await response.json();
                      if (data.success) {
                        console.log('테이블 스키마:', data.schema);
                        console.log('샘플 데이터:', data.sample_data);
                      }
                    } catch (error) {
                      console.error('스키마 조회 실패:', error);
                    }
                  }}
                  className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
                >
                  스키마 확인
                </Button>
>>>>>>> b22a8e6db77f171aa2ed5e811dd9c2716fd523c6
              </div>
            </div>
            
            <div className="bg-ecotrace-surface border border-ecotrace-border rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-ecotrace-secondary/50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">주문처명</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">오더번호</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">로트번호</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">생산품명</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">생산수량</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">생산수량 단위</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">투입일</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">종료일</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">공정</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">투입물명</th>
<<<<<<< HEAD
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">AI 추천명</th>
=======
>>>>>>> b22a8e6db77f171aa2ed5e811dd9c2716fd523c6
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">수량</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">투입물 단위</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ecotrace-border">
                    {filteredInputData.map((row) => (
                      <tr key={row.id} className="hover:bg-ecotrace-secondary/30 transition-colors">
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.주문처명 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.오더번호 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.로트번호 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.생산품명 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.생산수량 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.생산수량_단위 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.투입일 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.종료일 || '-'}</td>
                        <td className="px-4 py-4 text-ecotrace-text">{row.공정 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.투입물명 || '-'}</td>
<<<<<<< HEAD
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.AI추천답변 || row.투입물명 || '-'}</td>
=======
>>>>>>> b22a8e6db77f171aa2ed5e811dd9c2716fd523c6
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.수량 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.투입물_단위 || '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {filteredInputData.length === 0 && (
                <div className="text-center py-8 text-ecotrace-textSecondary">
                  <FileText className="w-12 h-12 mx-auto mb-4 text-ecotrace-textSecondary/50" />
                  <p>{inputData.length === 0 ? '실적정보 데이터가 없습니다.' : '필터 조건에 맞는 데이터가 없습니다.'}</p>
                </div>
              )}
            </div>
          </div>
        );

      case 'actual':
        return (
          <div className="space-y-6">
            {renderFilters()}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-ecotrace-text">투입물 데이터</h2>
                <p className="text-ecotrace-text-secondary">
                  생산에 투입되는 원자재 및 자재 정보를 관리합니다. {filteredInputData.length > 0 && `(${filteredInputData.length}개 결과)`}
                </p>
              </div>
              <div className="flex gap-3">
                <Button 
                  onClick={loadData}
                  disabled={isLoading}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
                >
                  <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                  {isLoading ? '로딩 중...' : '새로고침'}
                </Button>
              </div>
            </div>
            
            <div className="bg-ecotrace-surface border border-ecotrace-border rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-ecotrace-secondary/50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">주문처명</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">오더번호</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">로트번호</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">생산품명</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">생산수량</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">생산수량 단위</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">투입일</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">종료일</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">공정</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">투입물명</th>
<<<<<<< HEAD
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">AI 추천명</th>
=======
>>>>>>> b22a8e6db77f171aa2ed5e811dd9c2716fd523c6
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">수량</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">투입물 단위</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ecotrace-border">
                    {filteredInputData.map((row) => (
                      <tr key={row.id} className="hover:bg-ecotrace-secondary/30 transition-colors">
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.주문처명 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.오더번호 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.로트번호 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.생산품명 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.생산수량 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.생산수량_단위 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.투입일 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.종료일 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.공정 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.투입물명 || '-'}</td>
<<<<<<< HEAD
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.AI추천답변 || row.투입물명 || '-'}</td>
=======
>>>>>>> b22a8e6db77f171aa2ed5e811dd9c2716fd523c6
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.수량 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.투입물_단위 || '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {filteredInputData.length === 0 && (
                <div className="text-center py-8 text-ecotrace-textSecondary">
                  <Package className="w-12 h-12 mx-auto mb-4 text-ecotrace-textSecondary/50" />
                  <p>{inputData.length === 0 ? '투입물 데이터가 없습니다.' : '필터 조건에 맞는 데이터가 없습니다.'}</p>
                </div>
              )}
            </div>
          </div>
        );

      case 'output':
        return (
          <div className="space-y-6">
            {renderFilters()}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-ecotrace-text">산출물 데이터</h2>
                <p className="text-ecotrace-text-secondary">
<<<<<<< HEAD
                  생산된 제품 및 산출물 정보를 관리합니다. {filteredOutputData.length > 0 && `(${filteredOutputData.length}개 결과)`}
=======
                  생산된 제품 및 산출물 정보를 관리합니다. {filteredOutputData.length > 0 && `(${filteredInputData.length}개 결과)`}
>>>>>>> b22a8e6db77f171aa2ed5e811dd9c2716fd523c6
                </p>
              </div>
              <div className="flex gap-3">
                <Button 
                  onClick={loadData}
                  disabled={isLoading}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
                >
                  <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                  {isLoading ? '로딩 중...' : '새로고침'}
                </Button>
              </div>
            </div>
            
            <div className="bg-ecotrace-surface border border-ecotrace-border rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-ecotrace-secondary/50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">로트번호</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">생산품명</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">생산수량</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">생산수량 단위</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">투입일</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">종료일</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">공정</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">산출물명</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">수량</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">산출물 단위</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">주문처명</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">오더번호</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ecotrace-border">
                    {filteredOutputData.map((row) => (
                      <tr key={row.id} className="hover:bg-ecotrace-secondary/30 transition-colors">
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.로트번호 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.생산품명 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.생산수량 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.생산수량_단위 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.투입일 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.종료일 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.공정 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.산출물명 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.수량 || '-'}</td>
                        <td className="px-3 text-sm text-ecotrace-text">{row.산출물_단위 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.주문처명 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.오더번호 || '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {filteredOutputData.length === 0 && (
                <div className="text-center py-8 text-ecotrace-textSecondary">
                  <FileText className="w-12 h-12 mx-auto mb-4 text-ecotrace-textSecondary/50" />
                  <p>{outputData.length === 0 ? '산출물 데이터가 없습니다.' : '필터 조건에 맞는 데이터가 없습니다.'}</p>
                </div>
              )}
            </div>
          </div>
        );

      case 'manage':
        return (
          <div className="space-y-6">
                         <div className="flex items-center justify-between">
               <div>
                 <h2 className="text-2xl font-bold text-ecotrace-text">데이터 관리</h2>
                 <p className="text-ecotrace-text-secondary">
                   분류된 데이터를 체계적으로 관리합니다.
                   {activeSegment === 'mat' && filteredProcessProductData.length > 0 && ` (${filteredProcessProductData.length}개 결과)`}
                   {activeSegment === 'waste' && filteredWasteData.length > 0 && ` (${filteredWasteData.length}개 결과)`}
                   {activeSegment === 'util' && filteredUtilityData.length > 0 && ` (${filteredUtilityData.length}개 결과)`}
                   {activeSegment === 'source' && filteredFuelData.length > 0 && ` (${filteredFuelData.length}개 결과)`}
                 </p>
               </div>
              <div className="flex gap-3">
                <Button 
                  onClick={loadData}
                  disabled={isLoading}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
                >
                  <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                  {isLoading ? '로딩 중...' : '새로고침'}
                </Button>
              </div>
            </div>
            
                                                   {activeSegment === 'mat' && (
                <div className="bg-ecotrace-surface border border-ecotrace-border rounded-lg overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-ecotrace-secondary/50">
                        <tr>
                          <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">로트번호</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">생산수량</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">생산 시작일</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">생산 종료일</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">공정</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">투입물명</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">수량</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">단위</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">분류</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-ecotrace-border">
                        {filteredProcessProductData.map((row) => (
                          <tr key={row.id} className="hover:bg-ecotrace-secondary/30 transition-colors">
                            <td className="px-4 py-3 text-sm text-ecotrace-text">{row.로트번호 || '-'}</td>
                            <td className="px-4 py-3 text-sm text-ecotrace-text">{row.생산수량 || '-'}</td>
                            <td className="px-4 py-3 text-sm text-ecotrace-text">{row.투입일 || '-'}</td>
                            <td className="px-4 py-3 text-sm text-ecotrace-text">{row.종료일 || '-'}</td>
                            <td className="px-4 py-3 text-sm text-ecotrace-text">{row.공정 || '-'}</td>
                            <td className="px-4 py-3 text-sm text-ecotrace-text">{row.투입물명 || '-'}</td>
                            <td className="px-4 py-3 text-sm text-ecotrace-text">{row.수량 || '-'}</td>
                            <td className="px-4 py-3 text-sm text-ecotrace-text">{row.단위 || '-'}</td>
                            <td className="px-4 py-3 text-sm text-ecotrace-text">{row.분류 || '-'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  
                  {filteredProcessProductData.length === 0 && (
                    <div className="text-center py-8 text-ecotrace-textSecondary">
                      <Factory className="w-12 h-12 mx-auto mb-4 text-ecotrace-textSecondary/50" />
                      <p>{processProductData.length === 0 ? '공정생산품 데이터가 없습니다.' : '필터 조건에 맞는 데이터가 없습니다.'}</p>
                    </div>
                  )}
                </div>
              )}

                                                   {activeSegment === 'waste' && (
                <div className="bg-ecotrace-surface border border-ecotrace-border rounded-lg overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-ecotrace-secondary/50">
                        <tr>
                          <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">로트번호</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">생산수량</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">생산 시작일</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">생산 종료일</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">공정</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">투입물명</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">수량</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">단위</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">분류</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-ecotrace-border">
                        {filteredWasteData.map((row) => (
                          <tr key={row.id} className="hover:bg-ecotrace-secondary/30 transition-colors">
                            <td className="px-4 py-3 text-sm text-ecotrace-text">{row.로트번호 || '-'}</td>
                            <td className="px-4 py-3 text-sm text-ecotrace-text">{row.생산수량 || '-'}</td>
                            <td className="px-4 py-3 text-left text-sm text-ecotrace-text">{row.투입일 || '-'}</td>
                            <td className="px-4 py-3 text-sm text-ecotrace-text">{row.종료일 || '-'}</td>
                            <td className="px-4 py-3 text-sm text-ecotrace-text">{row.공정 || '-'}</td>
                            <td className="px-4 py-3 text-sm text-ecotrace-text">{row.투입물명 || '-'}</td>
                            <td className="px-4 py-3 text-sm text-ecotrace-text">{row.수량 || '-'}</td>
                            <td className="px-4 py-3 text-sm text-ecotrace-text">{row.단위 || '-'}</td>
                            <td className="px-4 py-3 text-sm text-ecotrace-text">{row.분류 || '-'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  
                  {filteredWasteData.length === 0 && (
                    <div className="text-center py-8 text-ecotrace-textSecondary">
                      <Settings className="w-12 h-12 mx-auto mb-4 text-ecotrace-textSecondary/50" />
                      <p>{wasteData.length === 0 ? '폐기물 데이터가 없습니다.' : '필터 조건에 맞는 데이터가 없습니다.'}</p>
                    </div>
                  )}
                </div>
              )}

                                                   {activeSegment === 'util' && (
                <div className="bg-ecotrace-surface border border-ecotrace-border rounded-lg overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-ecotrace-secondary/50">
                        <tr>
                          <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">로트번호</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">생산수량</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">생산 시작일</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">생산 종료일</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">공정</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">투입물명</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">수량</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">단위</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">분류</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-ecotrace-border">
                        {filteredUtilityData.map((row) => (
                          <tr key={row.id} className="hover:bg-ecotrace-secondary/30 transition-colors">
                            <td className="px-4 py-3 text-sm text-ecotrace-text">{row.로트번호 || '-'}</td>
                            <td className="px-4 py-3 text-sm text-ecotrace-text">{row.생산수량 || '-'}</td>
                            <td className="px-4 py-3 text-sm text-ecotrace-text">{row.투입일 || '-'}</td>
                            <td className="px-4 py-3 text-sm text-ecotrace-text">{row.종료일 || '-'}</td>
                            <td className="px-4 py-3 text-sm text-ecotrace-text">{row.공정 || '-'}</td>
                            <td className="px-4 py-3 text-sm text-ecotrace-text">{row.투입물명 || '-'}</td>
                            <td className="px-4 py-3 text-sm text-ecotrace-text">{row.수량 || '-'}</td>
                            <td className="px-4 py-3 text-sm text-ecotrace-text">{row.단위 || '-'}</td>
                            <td className="px-4 py-3 text-sm text-ecotrace-text">{row.분류 || '-'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  
                  {filteredUtilityData.length === 0 && (
                    <div className="text-center py-8 text-ecotrace-textSecondary">
                      <BarChart3 className="w-12 h-12 mx-auto mb-4 text-ecotrace-textSecondary/50" />
                      <p>{utilityData.length === 0 ? '유틸리티 데이터가 없습니다.' : '필터 조건에 맞는 데이터가 없습니다.'}</p>
                    </div>
                  )}
                </div>
              )}

                                                   {activeSegment === 'source' && (
                <div className="bg-ecotrace-surface border border-ecotrace-border rounded-lg overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-ecotrace-secondary/50">
                        <tr>
                          <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">로트번호</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">생산수량</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">생산 시작일</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">생산 종료일</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">공정</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">투입물명</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">수량</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">단위</th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">분류</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-ecotrace-border">
                        {filteredFuelData.map((row) => (
                          <tr key={row.id} className="hover:bg-ecotrace-secondary/30 transition-colors">
                            <td className="px-4 py-3 text-sm text-ecotrace-text">{row.로트번호 || '-'}</td>
                            <td className="px-4 py-3 text-sm text-ecotrace-text">{row.생산수량 || '-'}</td>
                            <td className="px-4 py-3 text-sm text-ecotrace-text">{row.투입일 || '-'}</td>
                            <td className="px-4 py-3 text-sm text-ecotrace-text">{row.종료일 || '-'}</td>
                            <td className="px-4 py-3 text-sm text-ecotrace-text">{row.공정 || '-'}</td>
                            <td className="px-4 py-3 text-sm text-ecotrace-text">{row.투입물명 || '-'}</td>
                            <td className="px-4 py-3 text-sm text-ecotrace-text">{row.수량 || '-'}</td>
                            <td className="px-4 py-3 text-sm text-ecotrace-text">{row.단위 || '-'}</td>
                            <td className="px-4 py-3 text-sm text-ecotrace-text">{row.분류 || '-'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  
                  {filteredFuelData.length === 0 && (
                    <div className="text-center py-8 text-ecotrace-textSecondary">
                      <Database className="w-12 h-12 mx-auto mb-4 text-ecotrace-textSecondary/50" />
                      <p>{fuelData.length === 0 ? '연료 데이터가 없습니다.' : '필터 조건에 맞는 데이터가 없습니다.'}</p>
                    </div>
                  )}
                </div>
              )}
          </div>
        );

      case 'transport':
        return (
          <div className="space-y-6">
            {renderFilters()}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-ecotrace-text">운송정보 데이터</h2>
                <p className="text-ecotrace-text-secondary">
                  원자재 및 제품의 운송 정보를 관리합니다. {filteredTransportData.length > 0 && `(${filteredTransportData.length}개 결과)`}
                </p>
              </div>
              <div className="flex gap-3">
                <Button 
                  onClick={loadData}
                  disabled={isLoading}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
                >
                  <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                  {isLoading ? '로딩 중...' : '새로고침'}
                </Button>
              </div>
            </div>
            
            <div className="bg-ecotrace-surface border border-ecotrace-border rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-ecotrace-secondary/50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">생산품명</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">로트번호</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">운송물질</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">운송수량</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">운송일자</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">도착공정</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">출발지</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">이동수단</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">주문처명</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">오더번호</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ecotrace-border">
                    {filteredTransportData.map((row) => (
                      <tr key={row.id} className="hover:bg-ecotrace-secondary/30 transition-colors">
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.생산품명 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.로트번호 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.운송물질 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.운송수량 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.운송일자 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.도착공정 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.출발지 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.이동수단 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.주문처명 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.오더번호 || '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {filteredTransportData.length === 0 && (
                <div className="text-center py-8 text-ecotrace-textSecondary">
                  <Truck className="w-4 h-12 mx-auto mb-4 text-ecotrace-textSecondary/50" />
                  <p>{transportData.length === 0 ? '운송정보 데이터가 없습니다.' : '필터 조건에 맞는 데이터가 없습니다.'}</p>
                </div>
              )}
            </div>
          </div>
        );

      case 'process':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-ecotrace-text">공정정보 데이터</h2>
                <p className="text-ecotrace-text-secondary">
                  생산 공정 및 프로세스 정보를 관리합니다.
                </p>
              </div>
              <div className="flex gap-3">
                <Button 
                  onClick={loadData}
                  disabled={isLoading}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
                >
                  <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                  {isLoading ? '로딩 중...' : '새로고침'}
                </Button>
              </div>
            </div>
            
            <div className="bg-ecotrace-surface border border-ecotrace-border rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-ecotrace-secondary/50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">공정명</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">생산제품</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">세부공정</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-ecotrace-textSecondary">공정 설명</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ecotrace-border">
                    {processData.map((row) => (
                      <tr key={row.id} className="hover:bg-ecotrace-secondary/30 transition-colors">
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.공정명 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.생산제품 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.세부공정 || '-'}</td>
                        <td className="px-4 py-3 text-sm text-ecotrace-text">{row.공정설명 || row['공정 설명'] || '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {processData.length === 0 && (
                <div className="text-center py-8 text-ecotrace-textSecondary">
                  <Factory className="w-12 h-12 mx-auto mb-4 text-ecotrace-textSecondary/50" />
                  <p>공정정보 데이터가 없습니다.</p>
                </div>
              )}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <CommonShell>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-ecotrace-text">LCA 관리</h1>
          <p className="text-ecotrace-text-secondary mt-2">
            생명주기 평가(Life Cycle Assessment) 데이터를 관리합니다.
          </p>
        </div>

        <LcaTabsNav
          activeTab={activeTab}
          onTabChange={handleTabChange}
          activeSegment={activeSegment}
          onSegmentChange={handleSegmentChange}
        />

        {/* 로딩 상태 표시 */}
        {isLoading && (
          <div className="text-center py-8">
            <RefreshCw className="w-8 h-8 mx-auto mb-4 animate-spin text-ecotrace-textSecondary" />
            <p className="text-ecotrace-textSecondary">데이터를 불러오는 중...</p>
          </div>
        )}

        {/* 에러 메시지 표시 */}
        {error && !isLoading && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                <X className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-red-400">데이터 로드 오류</h3>
                <p className="text-sm text-red-300">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* 탭 콘텐츠 렌더링 */}
        {!isLoading && !error && renderTabContent()}
      </div>
    </CommonShell>
  );
}

export default function LcaPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LcaPageContent />
    </Suspense>
  );
}
