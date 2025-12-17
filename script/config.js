// ===================================
// Configurações e Constantes do Sistema
// ===================================

const CONFIG = {
    // Constantes de Conversão
    HECTARE_TO_SOCCER_FIELDS: 1.4, // 1 hectare ≈ 1.4 campos de futebol
    HECTARE_TO_KM2: 0.01, // 1 hectare = 0.01 km²
    
    // Estimativas de CO2 por Bioma (toneladas por hectare)
    CO2_ESTIMATES: {
        'amazonia': 300,      // Floresta densa
        'cerrado': 150,       // Savana arborizada
        'mata-atlantica': 280, // Floresta tropical
        'caatinga': 80,       // Vegetação semiárida
        'pampa': 50,          // Campos
        'pantanal': 120       // Áreas úmidas
    },
    
    // Classificação de Impacto (em hectares)
    IMPACT_LEVELS: {
        LOW: 10,        // Até 10 hectares
        MEDIUM: 100,    // Até 100 hectares
        HIGH: 1000,     // Até 1000 hectares
        CRITICAL: Infinity // Acima de 1000 hectares
    },
    
    // Textos de classificação
    IMPACT_TEXTS: {
        LOW: 'Baixo',
        MEDIUM: 'Médio',
        HIGH: 'Alto',
        CRITICAL: 'Crítico'
    },
    
    // Classes CSS para impacto
    IMPACT_CLASSES: {
        LOW: 'impact-low',
        MEDIUM: 'impact-medium',
        HIGH: 'impact-high',
        CRITICAL: 'impact-critical'
    },
    
    // Validação
    MIN_AREA: 0.01,
    MAX_AREA: 1000000,
    
    // Formato de data
    DATE_FORMAT: {
        locale: 'pt-BR',
        options: { year: 'numeric', month: 'long', day: 'numeric' }
    }
};

// ===================================
// Dados dos Biomas Brasileiros
// ===================================

const BIOMES_DATA = {
    'amazonia': {
        name: 'Amazônia',
        description: 'Maior floresta tropical do mundo',
        area: 4196943, // km²
        states: ['AC', 'AM', 'AP', 'PA', 'RO', 'RR', 'MT', 'MA', 'TO']
    },
    'cerrado': {
        name: 'Cerrado',
        description: 'Savana mais rica em biodiversidade',
        area: 2036448,
        states: ['GO', 'TO', 'MT', 'MS', 'BA', 'MG', 'SP', 'PR', 'MA', 'PI']
    },
    'mata-atlantica': {
        name: 'Mata Atlântica',
        description: 'Um dos biomas mais ameaçados',
        area: 1110182,
        states: ['SP', 'RJ', 'MG', 'ES', 'PR', 'SC', 'RS', 'BA', 'SE', 'AL', 'PE', 'PB', 'RN', 'CE']
    },
    'caatinga': {
        name: 'Caatinga',
        description: 'Único bioma exclusivamente brasileiro',
        area: 844453,
        states: ['BA', 'CE', 'PI', 'PE', 'RN', 'PB', 'SE', 'AL', 'MA', 'MG']
    },
    'pampa': {
        name: 'Pampa',
        description: 'Campos sulinos',
        area: 176496,
        states: ['RS']
    },
    'pantanal': {
        name: 'Pantanal',
        description: 'Maior área úmida continental do mundo',
        area: 150355,
        states: ['MT', 'MS']
    }
};

// ===================================
// Estados Brasileiros
// ===================================

const STATES_DATA = {
    'AC': 'Acre',
    'AM': 'Amazonas',
    'PA': 'Pará',
    'RO': 'Rondônia',
    'MT': 'Mato Grosso',
    'MA': 'Maranhão',
    'TO': 'Tocantins',
    'GO': 'Goiás',
    'MS': 'Mato Grosso do Sul',
    'BA': 'Bahia',
    'MG': 'Minas Gerais',
    'SP': 'São Paulo',
    'RJ': 'Rio de Janeiro',
    'PR': 'Paraná',
    'SC': 'Santa Catarina',
    'RS': 'Rio Grande do Sul',
    'ES': 'Espírito Santo',
    'AL': 'Alagoas',
    'SE': 'Sergipe',
    'PE': 'Pernambuco',
    'PB': 'Paraíba',
    'RN': 'Rio Grande do Norte',
    'CE': 'Ceará',
    'PI': 'Piauí',
    'AP': 'Amapá',
    'RR': 'Roraima'
};

// ===================================
// Causas do Desmatamento
// ===================================

const CAUSES_DATA = {
    'agriculture': 'Agricultura',
    'livestock': 'Pecuária',
    'mining': 'Mineração',
    'urbanization': 'Urbanização',
    'logging': 'Extração de Madeira',
    'fire': 'Incêndio',
    'other': 'Outros'
};

// ===================================
// Tipos de Desmatamento
// ===================================

const TYPES_DATA = {
    'legal': 'Legal (Autorizado)',
    'illegal': 'Ilegal',
    'unknown': 'Não Identificado'
};

// ===================================
// Dados Pré-Existentes de Casos
// ===================================

const EXISTING_CASES = [
    {
        id: 1,
        biome: 'amazonia',
        state: 'PA',
        area: 1250.5,
        startDate: '2024-01-15',
        endDate: '2024-03-20',
        type: 'illegal',
        cause: 'livestock',
        description: 'Desmatamento ilegal detectado por satélite na região sul do Pará'
    },
    {
        id: 2,
        biome: 'cerrado',
        state: 'MT',
        area: 450.3,
        startDate: '2024-05-10',
        endDate: '2024-06-15',
        type: 'legal',
        cause: 'agriculture',
        description: 'Área autorizada para expansão agrícola'
    },
    {
        id: 3,
        biome: 'amazonia',
        state: 'AM',
        area: 2800.7,
        startDate: '2024-02-01',
        endDate: '2024-04-30',
        type: 'illegal',
        cause: 'mining',
        description: 'Garimpo ilegal na região central do Amazonas'
    },
    {
        id: 4,
        biome: 'mata-atlantica',
        state: 'SP',
        area: 15.8,
        startDate: '2024-07-05',
        endDate: '2024-07-25',
        type: 'legal',
        cause: 'urbanization',
        description: 'Expansão urbana autorizada na região metropolitana'
    },
    {
        id: 5,
        biome: 'cerrado',
        state: 'GO',
        area: 680.2,
        startDate: '2024-03-12',
        endDate: '2024-05-08',
        type: 'illegal',
        cause: 'agriculture',
        description: 'Conversão ilegal de cerrado para plantações de soja'
    },
    {
        id: 6,
        biome: 'pantanal',
        state: 'MS',
        area: 95.4,
        startDate: '2024-08-20',
        endDate: '2024-09-10',
        type: 'unknown',
        cause: 'fire',
        description: 'Área afetada por incêndios no Pantanal'
    },
    {
        id: 7,
        biome: 'amazonia',
        state: 'RO',
        area: 3200.0,
        startDate: '2024-01-01',
        endDate: '2024-06-30',
        type: 'illegal',
        cause: 'livestock',
        description: 'Grande área desmatada para pecuária em Rondônia'
    },
    {
        id: 8,
        biome: 'caatinga',
        state: 'BA',
        area: 125.6,
        startDate: '2024-04-15',
        endDate: '2024-05-20',
        type: 'legal',
        cause: 'logging',
        description: 'Extração autorizada de madeira na Caatinga baiana'
    },
    {
        id: 9,
        biome: 'mata-atlantica',
        state: 'RJ',
        area: 8.3,
        startDate: '2024-09-01',
        endDate: '2024-09-15',
        type: 'illegal',
        cause: 'urbanization',
        description: 'Construção irregular em área de preservação'
    },
    {
        id: 10,
        biome: 'cerrado',
        state: 'TO',
        area: 890.5,
        startDate: '2024-06-01',
        endDate: '2024-08-30',
        type: 'illegal',
        cause: 'agriculture',
        description: 'Expansão agrícola não autorizada no Tocantins'
    },
    {
        id: 11,
        biome: 'amazonia',
        state: 'AC',
        area: 520.8,
        startDate: '2024-02-20',
        endDate: '2024-04-10',
        type: 'illegal',
        cause: 'logging',
        description: 'Extração ilegal de madeira no Acre'
    },
    {
        id: 12,
        biome: 'pampa',
        state: 'RS',
        area: 45.2,
        startDate: '2024-10-01',
        endDate: '2024-10-20',
        type: 'legal',
        cause: 'agriculture',
        description: 'Conversão autorizada de campos para agricultura'
    }
];
