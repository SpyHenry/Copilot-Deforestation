// ===================================
// Módulo de Cálculos
// ===================================

class DeforestationCalculator {
    constructor() {
        this.results = null;
    }

    /**
     * Calcula todos os dados baseado nos inputs do formulário
     * @param {Object} formData - Dados do formulário
     * @returns {Object} Resultados calculados
     */
    calculate(formData) {
        const area = parseFloat(formData.area);
        const biome = formData.biome;
        
        // Validação
        if (!this.validateArea(area)) {
            throw new Error('Área inválida. Insira um valor entre 0.01 e 1.000.000 hectares.');
        }

        // Cálculos
        const soccerFields = this.convertToSoccerFields(area);
        const co2Released = this.calculateCO2(area, biome);
        const impactLevel = this.classifyImpact(area);
        const km2 = this.convertToKm2(area);
        const period = this.calculatePeriod(formData.startDate, formData.endDate);

        // Preparar resultados
        this.results = {
            area: area,
            areaFormatted: this.formatNumber(area),
            soccerFields: this.formatNumber(soccerFields),
            soccerFieldsRaw: soccerFields,
            co2Released: this.formatNumber(co2Released),
            co2ReleasedRaw: co2Released,
            impactLevel: impactLevel,
            impactText: CONFIG.IMPACT_TEXTS[impactLevel],
            impactClass: CONFIG.IMPACT_CLASSES[impactLevel],
            km2: this.formatNumber(km2),
            period: period,
            biome: formData.biome,
            biomeName: BIOMES_DATA[formData.biome]?.name || formData.biome,
            state: formData.state,
            stateName: STATES_DATA[formData.state] || formData.state,
            type: formData.type,
            typeName: TYPES_DATA[formData.type] || formData.type,
            cause: formData.cause,
            causeName: CAUSES_DATA[formData.cause] || formData.cause || 'Não especificada',
            startDate: formData.startDate,
            endDate: formData.endDate,
            daysElapsed: period.days
        };

        return this.results;
    }

    /**
     * Valida a área inserida
     */
    validateArea(area) {
        return area >= CONFIG.MIN_AREA && area <= CONFIG.MAX_AREA;
    }

    /**
     * Converte hectares para campos de futebol
     */
    convertToSoccerFields(hectares) {
        return hectares * CONFIG.HECTARE_TO_SOCCER_FIELDS;
    }

    /**
     * Converte hectares para km²
     */
    convertToKm2(hectares) {
        return hectares * CONFIG.HECTARE_TO_KM2;
    }

    /**
     * Calcula CO2 liberado baseado no bioma
     */
    calculateCO2(hectares, biome) {
        const co2PerHectare = CONFIG.CO2_ESTIMATES[biome] || 150;
        return hectares * co2PerHectare;
    }

    /**
     * Classifica o impacto do desmatamento
     */
    classifyImpact(area) {
        if (area <= CONFIG.IMPACT_LEVELS.LOW) {
            return 'LOW';
        } else if (area <= CONFIG.IMPACT_LEVELS.MEDIUM) {
            return 'MEDIUM';
        } else if (area <= CONFIG.IMPACT_LEVELS.HIGH) {
            return 'HIGH';
        } else {
            return 'CRITICAL';
        }
    }

    /**
     * Calcula período entre datas
     */
    calculatePeriod(startDate, endDate) {
        const start = new Date(startDate);
        const end = new Date(endDate);
        const diffTime = Math.abs(end - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        const startFormatted = start.toLocaleDateString(
            CONFIG.DATE_FORMAT.locale, 
            CONFIG.DATE_FORMAT.options
        );
        const endFormatted = end.toLocaleDateString(
            CONFIG.DATE_FORMAT.locale, 
            CONFIG.DATE_FORMAT.options
        );

        return {
            start: startFormatted,
            end: endFormatted,
            days: diffDays,
            formatted: `${startFormatted} até ${endFormatted} (${diffDays} dias)`
        };
    }

    /**
     * Formata número com separadores de milhares
     */
    formatNumber(num) {
        return new Intl.NumberFormat('pt-BR', {
            maximumFractionDigits: 2,
            minimumFractionDigits: 0
        }).format(num);
    }

    /**
     * Obtém os últimos resultados
     */
    getResults() {
        return this.results;
    }

    /**
     * Gera recomendações baseadas no impacto
     */
    generateRecommendations() {
        if (!this.results) return [];

        const recommendations = [];
        const impact = this.results.impactLevel;

        switch (impact) {
            case 'LOW':
                recommendations.push('Impacto considerado baixo, mas ainda relevante.');
                recommendations.push('Recomenda-se monitoramento contínuo da área.');
                break;
            case 'MEDIUM':
                recommendations.push('Impacto médio requer atenção.');
                recommendations.push('Considere programas de reflorestamento.');
                recommendations.push('Verificar licenças e autorizações ambientais.');
                break;
            case 'HIGH':
                recommendations.push('Impacto alto! Ação imediata necessária.');
                recommendations.push('Investigar causas e responsáveis.');
                recommendations.push('Implementar plano de recuperação da área.');
                recommendations.push('Notificar órgãos ambientais competentes.');
                break;
            case 'CRITICAL':
                recommendations.push('IMPACTO CRÍTICO! Situação de emergência ambiental.');
                recommendations.push('Acionar imediatamente órgãos ambientais (IBAMA, ICMBio).');
                recommendations.push('Investigação criminal pode ser necessária.');
                recommendations.push('Plano emergencial de contenção e recuperação.');
                recommendations.push('Monitoramento satélite intensivo.');
                break;
        }

        return recommendations;
    }

    /**
     * Calcula estatísticas adicionais
     */
    calculateAdditionalStats() {
        if (!this.results) return null;

        const area = this.results.area;
        const biome = this.results.biome;
        
        // Fatores de multiplicação por bioma
        const biomeFactors = {
            'amazonia': { trees: 500, species: 80, water: 150000 },
            'cerrado': { trees: 300, species: 40, water: 80000 },
            'mata-atlantica': { trees: 450, species: 70, water: 120000 },
            'caatinga': { trees: 150, species: 25, water: 40000 },
            'pampa': { trees: 100, species: 15, water: 30000 },
            'pantanal': { trees: 200, species: 50, water: 180000 }
        };
        
        const factor = biomeFactors[biome] || { trees: 400, species: 50, water: 100000 };
        
        return {
            // Estimativa de árvores perdidas
            treesLost: Math.round(area * factor.trees),
            
            // Estimativa de espécies afetadas
            speciesAffected: Math.round(area * factor.species),
            
            // Água retida pela floresta (litros/hectare/ano)
            waterRetention: Math.round(area * factor.water),
            
            // Oxigênio produzido anualmente (kg/hectare/ano)
            oxygenLoss: Math.round(area * 6000),
            
            // Sequestro de carbono anual em hectares
            carbonSequestration: Math.round(area * 15),
            
            // Perda de biomassa (toneladas)
            biomassLoss: Math.round(area * 200)
        };
    }

    /**
     * Calcula conversões úteis do CO2 liberado
     */
    getCO2Equivalences() {
        if (!this.results) return null;

        const co2 = this.results.co2ReleasedRaw;
        
        return {
            // Viagens de carro (considerando 0.21 kg CO2/km)
            carTrips: Math.round(co2 * 1000 / 0.21 / 10000), // dividido por 10.000km de viagem
            
            // Voos comerciais (considerando 0.255 kg CO2/km)
            flights: Math.round(co2 * 1000 / 0.255 / 10000), // dividido por 10.000km de voo
            
            // Consumo de eletricidade (considerando 0.5 kg CO2/kWh)
            electricityYears: Math.round(co2 * 1000 / (0.5 * 365 * 30)), // 30 anos de uso
            
            // Emissões equivalentes a pessoas/ano (média 4 toneladas por pessoa/ano)
            peopleYearEquiv: Math.round(co2 / 4),
            
            // Equivalência em árvores plantadas (1 árvore absorve 20kg CO2/ano)
            treesNeeded: Math.round(co2 * 1000 / 20 / 50) // para 50 anos
        };
    }
}

// Criar instância global
const calculator = new DeforestationCalculator();
