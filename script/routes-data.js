// ===================================
// Módulo de Rotas e Dados Dinâmicos
// ===================================

class DataManager {
    constructor() {
        this.historicalData = [];
        this.currentSession = null;
    }

    /**
     * Inicializa dados da sessão
     */
    init() {
        this.loadSessionData();
        this.setupDataPersistence();
    }

    /**
     * Carrega dados da sessão (localStorage)
     */
    loadSessionData() {
        try {
            const savedData = localStorage.getItem('deforestation_history');
            if (savedData) {
                this.historicalData = JSON.parse(savedData);
                console.log(`📊 ${this.historicalData.length} registros carregados do histórico`);
            }
        } catch (error) {
            console.warn('Não foi possível carregar dados do histórico:', error);
        }
    }

    /**
     * Salva cálculo no histórico
     */
    saveCalculation(results) {
        const record = {
            id: this.generateId(),
            timestamp: new Date().toISOString(),
            data: results
        };

        this.historicalData.unshift(record);
        
        // Limitar histórico a 50 registros
        if (this.historicalData.length > 50) {
            this.historicalData = this.historicalData.slice(0, 50);
        }

        this.persistData();
        return record;
    }

    /**
     * Persiste dados no localStorage
     */
    persistData() {
        try {
            localStorage.setItem('deforestation_history', JSON.stringify(this.historicalData));
        } catch (error) {
            console.warn('Não foi possível salvar dados:', error);
        }
    }

    /**
     * Configura persistência automática
     */
    setupDataPersistence() {
        // Salvar dados antes de sair da página
        window.addEventListener('beforeunload', () => {
            this.persistData();
        });
    }

    /**
     * Obtém histórico de cálculos
     */
    getHistory(limit = 10) {
        return this.historicalData.slice(0, limit);
    }

    /**
     * Limpa histórico
     */
    clearHistory() {
        this.historicalData = [];
        localStorage.removeItem('deforestation_history');
        console.log('🗑️ Histórico limpo');
    }

    /**
     * Gera estatísticas do histórico
     */
    getHistoryStats() {
        if (this.historicalData.length === 0) {
            return null;
        }

        const totalArea = this.historicalData.reduce((sum, record) => {
            return sum + (record.data.area || 0);
        }, 0);

        const totalCO2 = this.historicalData.reduce((sum, record) => {
            return sum + (record.data.co2ReleasedRaw || 0);
        }, 0);

        // Contar por bioma
        const biomeCount = {};
        this.historicalData.forEach(record => {
            const biome = record.data.biome;
            biomeCount[biome] = (biomeCount[biome] || 0) + 1;
        });

        // Bioma mais afetado
        const mostAffectedBiome = Object.entries(biomeCount)
            .sort((a, b) => b[1] - a[1])[0];

        return {
            totalCalculations: this.historicalData.length,
            totalArea: totalArea,
            totalCO2: totalCO2,
            avgArea: totalArea / this.historicalData.length,
            mostAffectedBiome: mostAffectedBiome ? {
                biome: BIOMES_DATA[mostAffectedBiome[0]]?.name,
                count: mostAffectedBiome[1]
            } : null
        };
    }

    /**
     * Exporta dados para JSON
     */
    exportData() {
        const dataStr = JSON.stringify(this.historicalData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `desmatamento_historico_${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        
        URL.revokeObjectURL(url);
    }

    /**
     * Gera ID único
     */
    generateId() {
        return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }

    /**
     * Filtra dados por bioma
     */
    filterByBiome(biome) {
        return this.historicalData.filter(record => record.data.biome === biome);
    }

    /**
     * Filtra dados por estado
     */
    filterByState(state) {
        return this.historicalData.filter(record => record.data.state === state);
    }

    /**
     * Filtra dados por período
     */
    filterByDateRange(startDate, endDate) {
        const start = new Date(startDate);
        const end = new Date(endDate);
        
        return this.historicalData.filter(record => {
            const recordDate = new Date(record.timestamp);
            return recordDate >= start && recordDate <= end;
        });
    }

    /**
     * Obtém dados agregados por bioma
     */
    getAggregatedByBiome() {
        const aggregated = {};

        this.historicalData.forEach(record => {
            const biome = record.data.biome;
            if (!aggregated[biome]) {
                aggregated[biome] = {
                    biomeName: record.data.biomeName,
                    count: 0,
                    totalArea: 0,
                    totalCO2: 0
                };
            }

            aggregated[biome].count++;
            aggregated[biome].totalArea += record.data.area || 0;
            aggregated[biome].totalCO2 += record.data.co2ReleasedRaw || 0;
        });

        return aggregated;
    }
}

// Criar instância global
const dataManager = new DataManager();
