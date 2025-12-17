// ===================================
// Módulo de Interface do Usuário
// ===================================

class UIManager {
    constructor() {
        this.form = document.getElementById('deforestation-form');
        this.resultsContainer = document.getElementById('results-container');
        this.statsGrid = document.getElementById('stats-grid');
        this.detailsSection = document.getElementById('details-section');
    }

    /**
     * Inicializa os event listeners da UI
     */
    init() {
        this.setupFormSubmit();
        this.setupFormReset();
        this.setupSmoothScroll();
    }

    /**
     * Configura o submit do formulário
     */
    setupFormSubmit() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleFormSubmit();
        });
    }

    /**
     * Configura o reset do formulário
     */
    setupFormReset() {
        this.form.addEventListener('reset', () => {
            setTimeout(() => this.hideResults(), 100);
        });
    }

    /**
     * Configura scroll suave para links de navegação
     */
    setupSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });
    }

    /**
     * Processa o envio do formulário
     */
    handleFormSubmit() {
        try {
            // Coletar dados do formulário
            const formData = this.getFormData();
            
            // Validar datas
            if (!this.validateDates(formData.startDate, formData.endDate)) {
                this.showError('A data final deve ser posterior à data inicial.');
                return;
            }

            // Calcular resultados
            const results = calculator.calculate(formData);
            
            // Exibir resultados
            this.displayResults(results);
            
            // Scroll para resultados
            document.getElementById('results').scrollIntoView({ 
                behavior: 'smooth', 
                block: 'start' 
            });

        } catch (error) {
            this.showError(error.message);
        }
    }

    /**
     * Coleta dados do formulário
     */
    getFormData() {
        const formData = new FormData(this.form);
        return {
            biome: formData.get('biome'),
            state: formData.get('state'),
            area: formData.get('area'),
            startDate: formData.get('start-date'),
            endDate: formData.get('end-date'),
            type: formData.get('type'),
            cause: formData.get('cause')
        };
    }

    /**
     * Valida as datas
     */
    validateDates(startDate, endDate) {
        return new Date(endDate) >= new Date(startDate);
    }

    /**
     * Exibe os resultados calculados
     */
    displayResults(results) {
        // Limpar estado vazio
        this.resultsContainer.innerHTML = '';
        
        // Atualizar cards de estatísticas
        this.updateStatsCards(results);
        
        // Atualizar detalhes
        this.updateDetails(results);
        
        // Mostrar seções
        this.statsGrid.hidden = false;
        this.detailsSection.hidden = false;
        
        // Adicionar animação
        this.statsGrid.classList.add('fade-in');
        this.detailsSection.classList.add('fade-in');

        // Adicionar recomendações
        this.displayRecommendations(calculator.generateRecommendations());
    }

    /**
     * Atualiza os cards de estatísticas
     */
    updateStatsCards(results) {
        // Área Total
        document.getElementById('stat-area').textContent = results.areaFormatted;
        
        // Campos de Futebol
        document.getElementById('stat-equivalent').textContent = results.soccerFields;
        
        // CO2
        document.getElementById('stat-co2').textContent = results.co2Released;
        
        // Impacto
        const impactElement = document.getElementById('stat-impact');
        impactElement.textContent = results.impactText;
        
        // Aplicar classe de cor no card de impacto
        const impactCard = impactElement.closest('.stat-card');
        // Remover classes anteriores
        impactCard.classList.remove('impact-low', 'impact-medium', 'impact-high', 'impact-critical');
        // Adicionar nova classe
        impactCard.classList.add(results.impactClass);
    }

    /**
     * Atualiza os detalhes da análise
     */
    updateDetails(results) {
        document.getElementById('detail-biome').textContent = results.biomeName;
        document.getElementById('detail-state').textContent = results.stateName;
        document.getElementById('detail-period').textContent = results.period.formatted;
        document.getElementById('detail-type').textContent = results.typeName;
        document.getElementById('detail-cause').textContent = results.causeName;

        // Atualizar área do gráfico com estatísticas adicionais
        const additionalStats = calculator.calculateAdditionalStats();
        this.displayAdditionalStats(additionalStats);
    }

    /**
     * Exibe estatísticas adicionais
     */
    displayAdditionalStats(stats) {
        const chartContainer = document.getElementById('chart-container');
        
        if (!stats) {
            chartContainer.innerHTML = '<p>Estatísticas adicionais não disponíveis</p>';
            return;
        }

        chartContainer.innerHTML = `
            <div style="width: 100%; text-align: left;">
                <h4 style="color: var(--primary-green); margin-bottom: 1rem;">Estimativas de Impacto:</h4>
                <ul style="list-style: none; padding: 0;">
                    <li style="padding: 0.5rem 0; border-bottom: 1px solid var(--medium-gray);">
                        <strong>🌳 Árvores perdidas:</strong> ~${this.formatNumber(stats.treesLost)}
                    </li>
                    <li style="padding: 0.5rem 0; border-bottom: 1px solid var(--medium-gray);">
                        <strong>🦜 Espécies afetadas:</strong> ~${this.formatNumber(stats.speciesAffected)}
                    </li>
                    <li style="padding: 0.5rem 0; border-bottom: 1px solid var(--medium-gray);">
                        <strong>💧 Retenção de água (anual):</strong> ~${this.formatNumber(stats.waterRetention)} litros
                    </li>
                    <li style="padding: 0.5rem 0;">
                        <strong>🌬️ Perda de oxigênio (anual):</strong> ~${this.formatNumber(stats.oxygenLoss)} kg
                    </li>
                </ul>
            </div>
        `;
    }

    /**
     * Exibe recomendações
     */
    displayRecommendations(recommendations) {
        if (recommendations.length === 0) return;

        const recommendationsHTML = `
            <div class="recommendations" style="
                background-color: var(--light-gray);
                padding: var(--spacing-lg);
                border-radius: 8px;
                margin-top: var(--spacing-lg);
                border-left: 4px solid var(--warning-orange);
            ">
                <h4 style="color: var(--primary-green); margin-bottom: var(--spacing-sm);">
                    ⚠️ Recomendações:
                </h4>
                <ul style="margin-left: var(--spacing-md);">
                    ${recommendations.map(rec => `<li style="margin: var(--spacing-xs) 0;">${rec}</li>`).join('')}
                </ul>
            </div>
        `;

        this.detailsSection.insertAdjacentHTML('beforeend', recommendationsHTML);
    }

    /**
     * Esconde os resultados
     */
    hideResults() {
        this.resultsContainer.innerHTML = `
            <div class="empty-state">
                <p>Preencha o formulário acima para visualizar os resultados</p>
            </div>
        `;
        this.statsGrid.hidden = true;
        this.detailsSection.hidden = true;
    }

    /**
     * Exibe mensagem de erro
     */
    showError(message) {
        this.resultsContainer.innerHTML = `
            <div class="error-message" style="
                background-color: #ffebee;
                color: var(--danger-red);
                padding: var(--spacing-md);
                border-radius: 8px;
                border-left: 4px solid var(--danger-red);
                text-align: center;
            ">
                <strong>❌ Erro:</strong> ${message}
            </div>
        `;
        
        this.statsGrid.hidden = true;
        this.detailsSection.hidden = true;

        // Remover mensagem após 5 segundos
        setTimeout(() => {
            if (this.resultsContainer.querySelector('.error-message')) {
                this.hideResults();
            }
        }, 5000);
    }

    /**
     * Formata número
     */
    formatNumber(num) {
        return new Intl.NumberFormat('pt-BR').format(num);
    }
}

// Criar instância global
const uiManager = new UIManager();
