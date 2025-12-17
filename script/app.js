// ===================================
// Aplicação Principal
// ===================================

class DeforestationApp {
    constructor() {
        this.version = '1.0.0';
        this.initialized = false;
    }

    /**
     * Inicializa a aplicação
     */
    async init() {
        if (this.initialized) {
            console.warn('⚠️ Aplicação já inicializada');
            return;
        }

        console.log(`🌳 Iniciando Calculadora de Desmatamento v${this.version}`);

        try {
            // Inicializar módulos
            this.initializeModules();
            
            // Configurar validações
            this.setupValidations();
            
            // Carregar dados persistidos
            this.loadPersistedData();
            
            // Aplicar configurações iniciais
            this.applyInitialConfig();
            
            // Adicionar listeners globais
            this.setupGlobalListeners();

            this.initialized = true;
            console.log('✅ Aplicação inicializada com sucesso');
            
            // Mostrar informações do sistema (se em desenvolvimento)
            this.showSystemInfo();

        } catch (error) {
            console.error('❌ Erro ao inicializar aplicação:', error);
            this.handleInitError(error);
        }
    }

    /**
     * Inicializa os módulos da aplicação
     */
    initializeModules() {
        // Carregar dados existentes primeiro
        this.loadExistingCases();
        console.log('✓ Dados existentes carregados');

        // Inicializar UI Manager
        uiManager.init();
        console.log('✓ UI Manager inicializado');

        // Inicializar Data Manager
        dataManager.init();
        console.log('✓ Data Manager inicializado');
        
        // Exibir casos na interface
        this.displayCases();
        console.log('✓ Casos exibidos');
        
        // Exibir estatísticas gerais
        this.displayOverview();
        console.log('✓ Estatísticas gerais exibidas');
    }

    /**
     * Carrega casos pré-existentes
     */
    loadExistingCases() {
        EXISTING_CASES.forEach(caseData => {
            const results = calculator.calculate(caseData);
            dataManager.saveCalculation(results);
        });
    }

    /**
     * Exibe todos os casos como cards
     */
    displayCases() {
        const casesGrid = document.getElementById('cases-grid');
        if (!casesGrid) return;

        const cases = dataManager.getHistory(100); // Pegar todos
        
        if (cases.length === 0) {
            casesGrid.innerHTML = '<p style="text-align: center; padding: 2rem;">Nenhum caso registrado</p>';
            return;
        }

        casesGrid.innerHTML = cases.map(caseRecord => {
            const data = caseRecord.data;
            const badgeClass = `badge-${data.impactLevel.toLowerCase()}`;
            
            return `
                <article class="case-card" data-case-id="${caseRecord.id}">
                    <div class="case-card-header">
                        <h3 class="case-card-title">${data.biomeName}</h3>
                        <span class="case-card-badge ${badgeClass}">${data.impactText}</span>
                    </div>
                    
                    <div class="case-card-info">
                        <div class="case-card-info-item">
                            <span class="case-card-info-label">📍 Estado:</span>
                            <span class="case-card-info-value">${data.stateName}</span>
                        </div>
                        <div class="case-card-info-item">
                            <span class="case-card-info-label">📏 Área:</span>
                            <span class="case-card-info-value">${data.areaFormatted} ha</span>
                        </div>
                        <div class="case-card-info-item">
                            <span class="case-card-info-label">⚠️ Tipo:</span>
                            <span class="case-card-info-value">${data.typeName}</span>
                        </div>
                        <div class="case-card-info-item">
                            <span class="case-card-info-label">🔥 Causa:</span>
                            <span class="case-card-info-value">${data.causeName}</span>
                        </div>
                    </div>
                    
                    <div class="case-card-footer">
                        <span>📅 ${data.period.days} dias</span>
                        <span class="case-card-action">Ver Detalhes →</span>
                    </div>
                </article>
            `;
        }).join('');

        // Adicionar listeners para abrir detalhes
        casesGrid.querySelectorAll('.case-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const caseId = card.dataset.caseId;
                this.showCaseDetails(caseId);
            });
        });
    }

    /**
     * Mostra detalhes de um caso em modal
     */
    showCaseDetails(caseId) {
        const caseRecord = dataManager.getHistory(100).find(c => c.id === caseId);
        if (!caseRecord) return;

        const data = caseRecord.data;
        const additionalStats = calculator.calculateAdditionalStats();

        // Criar modal
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${data.biomeName} - ${data.stateName}</h3>
                    <button class="modal-close" aria-label="Fechar">&times;</button>
                </div>
                <div class="modal-body">
                    ${this.generateDetailsHTML(data, additionalStats)}
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Fechar ao clicar no X ou fora do modal
        modal.querySelector('.modal-close').addEventListener('click', () => modal.remove());
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });

        // Fechar com ESC
        const escHandler = (e) => {
            if (e.key === 'Escape') {
                modal.remove();
                document.removeEventListener('keydown', escHandler);
            }
        };
        document.addEventListener('keydown', escHandler);
    }

    /**
     * Gera HTML dos detalhes
     */
    generateDetailsHTML(data, additionalStats) {
        const recommendations = calculator.generateRecommendations();
        const co2Equiv = calculator.getCO2Equivalences();
        
        return `
            <div class="stats-grid" style="margin-bottom: 2rem;">
                <div class="stat-card">
                    <h3>Área Total</h3>
                    <p class="stat-value">${data.areaFormatted}</p>
                    <p class="stat-unit">hectares</p>
                </div>
                <div class="stat-card">
                    <h3>Equivalente a</h3>
                    <p class="stat-value">${data.soccerFields}</p>
                    <p class="stat-unit">campos de futebol</p>
                </div>
                <div class="stat-card">
                    <h3>CO₂ Liberado</h3>
                    <p class="stat-value">${data.co2Released}</p>
                    <p class="stat-unit">toneladas</p>
                </div>
                <div class="stat-card ${data.impactClass}">
                    <h3>Impacto</h3>
                    <p class="stat-value">${data.impactText}</p>
                    <p class="stat-unit">classificação</p>
                </div>
            </div>

            <div class="details-section" style="background-color: var(--light-gray); padding: 1.5rem; border-radius: 8px; margin-bottom: 1.5rem;">
                <h4 style="color: var(--primary-green); margin-bottom: 1rem;">Informações do Caso</h4>
                <dl class="details-list">
                    <dt>Bioma:</dt><dd>${data.biomeName}</dd>
                    <dt>Estado:</dt><dd>${data.stateName}</dd>
                    <dt>Período:</dt><dd>${data.period.formatted}</dd>
                    <dt>Tipo:</dt><dd>${data.typeName}</dd>
                    <dt>Causa:</dt><dd>${data.causeName}</dd>
                </dl>
            </div>

            ${additionalStats ? `
            <div style="background-color: var(--light-gray); padding: 1.5rem; border-radius: 8px; margin-bottom: 1.5rem;">
                <h4 style="color: var(--primary-green); margin-bottom: 1rem;">📊 Estimativas de Impacto Ambiental</h4>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem;">
                    <div style="border-left: 4px solid var(--secondary-green); padding-left: 1rem;">
                        <strong>🌳 Árvores Perdidas:</strong>
                        <p style="font-size: 1.3rem; color: var(--secondary-green); margin: 0.5rem 0;">~${this.formatNumber(additionalStats.treesLost)}</p>
                        <small>estimativa de árvores na área</small>
                    </div>
                    <div style="border-left: 4px solid var(--warning-orange); padding-left: 1rem;">
                        <strong>🦜 Espécies Afetadas:</strong>
                        <p style="font-size: 1.3rem; color: var(--warning-orange); margin: 0.5rem 0;">~${this.formatNumber(additionalStats.speciesAffected)}</p>
                        <small>espécies potencialmente impactadas</small>
                    </div>
                    <div style="border-left: 4px solid var(--info-blue); padding-left: 1rem;">
                        <strong>💧 Retenção de Água:</strong>
                        <p style="font-size: 1.3rem; color: var(--info-blue); margin: 0.5rem 0;">~${this.formatNumber(additionalStats.waterRetention)}</p>
                        <small>litros/ano perdidos</small>
                    </div>
                    <div style="border-left: 4px solid var(--light-green); padding-left: 1rem;">
                        <strong>🌬️ Oxigênio Perdido:</strong>
                        <p style="font-size: 1.3rem; color: var(--light-green); margin: 0.5rem 0;">~${this.formatNumber(additionalStats.oxygenLoss)}</p>
                        <small>kg/ano de O₂</small>
                    </div>
                    <div style="border-left: 4px solid var(--secondary-green); padding-left: 1rem;">
                        <strong>🌍 Sequestro de Carbono:</strong>
                        <p style="font-size: 1.3rem; color: var(--secondary-green); margin: 0.5rem 0;">~${this.formatNumber(additionalStats.carbonSequestration)}</p>
                        <small>toneladas/ano perdidas</small>
                    </div>
                    <div style="border-left: 4px solid var(--danger-red); padding-left: 1rem;">
                        <strong>⚖️ Perda de Biomassa:</strong>
                        <p style="font-size: 1.3rem; color: var(--danger-red); margin: 0.5rem 0;">~${this.formatNumber(additionalStats.biomassLoss)}</p>
                        <small>toneladas de biomassa</small>
                    </div>
                </div>
            </div>
            ` : ''}

            ${co2Equiv ? `
            <div style="background-color: #e8f5e9; padding: 1.5rem; border-radius: 8px; margin-bottom: 1.5rem; border-left: 4px solid var(--secondary-green);">
                <h4 style="color: var(--primary-green); margin-bottom: 1rem;">📈 Para Entender a Magnitude do CO₂ Liberado</h4>
                <p style="margin-bottom: 1rem; color: var(--dark-gray);">O CO₂ liberado neste desmatamento é equivalente a:</p>
                <ul style="list-style: none; padding: 0; color: var(--dark-gray);">
                    <li style="padding: 0.5rem 0;"><strong>🚗</strong> ${this.formatNumber(co2Equiv.carTrips)} viagens de carro de 10.000 km</li>
                    <li style="padding: 0.5rem 0;"><strong>✈️</strong> ${this.formatNumber(co2Equiv.flights)} voos comerciais de 10.000 km</li>
                    <li style="padding: 0.5rem 0;"><strong>💡</strong> ${this.formatNumber(co2Equiv.electricityYears)} anos de consumo de eletricidade (30 anos)</li>
                    <li style="padding: 0.5rem 0;"><strong>👥</strong> ${this.formatNumber(co2Equiv.peopleYearEquiv)} pessoas durante 1 ano</li>
                    <li style="padding: 0.5rem 0;"><strong>🌱</strong> ${this.formatNumber(co2Equiv.treesNeeded)} árvores durante 50 anos de crescimento</li>
                </ul>
            </div>
            ` : ''}

            ${recommendations.length > 0 ? `
            <div style="background-color: #fff3cd; padding: 1.5rem; border-radius: 8px; border-left: 4px solid var(--warning-orange);">
                <h4 style="color: var(--primary-green); margin-bottom: 1rem;">⚠️ Recomendações</h4>
                <ul style="margin-left: 1rem;">
                    ${recommendations.map(rec => `<li style="margin: 0.5rem 0;">${rec}</li>`).join('')}
                </ul>
            </div>
            ` : ''}
        `;
    }

    /**
     * Exibe estatísticas gerais
     */
    displayOverview() {
        const overviewStats = document.getElementById('overview-stats');
        if (!overviewStats) return;

        const stats = dataManager.getHistoryStats();
        if (!stats) {
            overviewStats.innerHTML = '<p>Carregando estatísticas...</p>';
            return;
        }

        const aggregated = dataManager.getAggregatedByBiome();
        const biomesCount = Object.keys(aggregated).length;

        overviewStats.innerHTML = `
            <div class="stat-card">
                <h3>Total de Casos</h3>
                <p class="stat-value">${stats.totalCalculations}</p>
                <p class="stat-unit">registros</p>
            </div>
            <div class="stat-card">
                <h3>Área Total Desmatada</h3>
                <p class="stat-value">${this.formatNumber(stats.totalArea)}</p>
                <p class="stat-unit">hectares</p>
            </div>
            <div class="stat-card">
                <h3>CO₂ Total Liberado</h3>
                <p class="stat-value">${this.formatNumber(stats.totalCO2)}</p>
                <p class="stat-unit">toneladas</p>
            </div>
            <div class="stat-card">
                <h3>Biomas Afetados</h3>
                <p class="stat-value">${biomesCount}</p>
                <p class="stat-unit">de 6 biomas</p>
            </div>
        `;
    }

    /**
     * Formata número
     */
    formatNumber(num) {
        return new Intl.NumberFormat('pt-BR', {
            maximumFractionDigits: 2,
            minimumFractionDigits: 0
        }).format(num);
    }

    /**
     * Configura validações de formulário
     */
    setupValidations() {
        const areaInput = document.getElementById('area');
        const startDateInput = document.getElementById('start-date');
        const endDateInput = document.getElementById('end-date');

        // Validação de área
        if (areaInput) {
            areaInput.addEventListener('input', (e) => {
                const value = parseFloat(e.target.value);
                if (value < CONFIG.MIN_AREA || value > CONFIG.MAX_AREA) {
                    e.target.setCustomValidity(
                        `Área deve estar entre ${CONFIG.MIN_AREA} e ${CONFIG.MAX_AREA} hectares`
                    );
                } else {
                    e.target.setCustomValidity('');
                }
            });
        }

        // Configurar data máxima como hoje
        const today = new Date().toISOString().split('T')[0];
        if (startDateInput) startDateInput.max = today;
        if (endDateInput) endDateInput.max = today;

        // Validação de datas
        if (startDateInput && endDateInput) {
            startDateInput.addEventListener('change', () => {
                endDateInput.min = startDateInput.value;
            });
        }
    }

    /**
     * Carrega dados persistidos
     */
    loadPersistedData() {
        const stats = dataManager.getHistoryStats();
        if (stats && stats.totalCalculations > 0) {
            console.log(`📈 Histórico: ${stats.totalCalculations} cálculos realizados`);
            console.log(`📊 Área total acumulada: ${stats.totalArea.toFixed(2)} hectares`);
        }
    }

    /**
     * Aplica configurações iniciais
     */
    applyInitialConfig() {
        // Preencher informações dinâmicas
        this.updateBiomeInfo();
        
        // Configurar tooltips (se necessário)
        this.setupTooltips();
    }

    /**
     * Atualiza informações sobre biomas
     */
    updateBiomeInfo() {
        const biomeSelect = document.getElementById('biome');
        if (!biomeSelect) return;

        biomeSelect.addEventListener('change', (e) => {
            const selectedBiome = e.target.value;
            if (selectedBiome && BIOMES_DATA[selectedBiome]) {
                const biomeData = BIOMES_DATA[selectedBiome];
                console.log(`ℹ️ Bioma selecionado: ${biomeData.name} - ${biomeData.description}`);
            }
        });
    }

    /**
     * Configura tooltips e dicas
     */
    setupTooltips() {
        // Adicionar títulos informativos aos campos
        const areaInput = document.getElementById('area');
        if (areaInput) {
            areaInput.title = 'Insira a área desmatada em hectares (1 hectare ≈ 1.4 campos de futebol)';
        }
    }

    /**
     * Configura listeners globais
     */
    setupGlobalListeners() {
        // Salvar novo caso e atualizar interface
        const form = document.getElementById('deforestation-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                try {
                    const formData = uiManager.getFormData();
                    const results = calculator.calculate(formData);
                    dataManager.saveCalculation(results);
                    
                    // Recarregar displays
                    this.displayCases();
                    this.displayOverview();
                    
                    // Fechar o details e mostrar mensagem
                    document.querySelector('.add-case-toggle').removeAttribute('open');
                    form.reset();
                    
                    alert('✅ Novo caso adicionado com sucesso!');
                    console.log('💾 Novo caso salvo');
                } catch (error) {
                    alert('❌ Erro: ' + error.message);
                }
            });
        }

        // Atalhos de teclado
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + K para limpar formulário
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                document.getElementById('deforestation-form')?.reset();
                uiManager.hideResults();
                console.log('🧹 Formulário limpo');
            }

            // Ctrl/Cmd + E para exportar dados
            if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
                e.preventDefault();
                dataManager.exportData();
                console.log('📥 Dados exportados');
            }
        });

        // Log de navegação
        window.addEventListener('popstate', () => {
            console.log('📍 Navegação: ', window.location.hash);
        });
    }

    /**
     * Mostra informações do sistema (desenvolvimento)
     */
    showSystemInfo() {
        if (this.isDevelopment()) {
            console.group('🔧 Informações do Sistema');
            console.log('Versão:', this.version);
            console.log('Ambiente:', navigator.userAgent);
            console.log('LocalStorage disponível:', this.isLocalStorageAvailable());
            console.log('Biomas configurados:', Object.keys(BIOMES_DATA).length);
            console.log('Estados configurados:', Object.keys(STATES_DATA).length);
            console.groupEnd();
        }
    }

    /**
     * Verifica se está em desenvolvimento
     */
    isDevelopment() {
        return window.location.hostname === 'localhost' || 
               window.location.hostname === '127.0.0.1';
    }

    /**
     * Verifica disponibilidade do localStorage
     */
    isLocalStorageAvailable() {
        try {
            const test = '__test__';
            localStorage.setItem(test, test);
            localStorage.removeItem(test);
            return true;
        } catch (e) {
            return false;
        }
    }

    /**
     * Trata erro de inicialização
     */
    handleInitError(error) {
        const errorMessage = `
            <div style="
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: white;
                padding: 2rem;
                border-radius: 8px;
                box-shadow: 0 10px 40px rgba(0,0,0,0.3);
                max-width: 500px;
                text-align: center;
                z-index: 9999;
            ">
                <h2 style="color: #d32f2f; margin-bottom: 1rem;">❌ Erro de Inicialização</h2>
                <p>Não foi possível inicializar a aplicação.</p>
                <p style="color: #666; font-size: 0.9rem; margin-top: 1rem;">
                    ${error.message}
                </p>
                <button onclick="location.reload()" style="
                    margin-top: 1rem;
                    padding: 0.5rem 2rem;
                    background: #2d5016;
                    color: white;
                    border: none;
                    border-radius: 4px;
                    cursor: pointer;
                    font-size: 1rem;
                ">
                    Recarregar Página
                </button>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', errorMessage);
    }

    /**
     * Método para adicionar funcionalidades extras
     */
    addFeature(name, callback) {
        console.log(`➕ Adicionando feature: ${name}`);
        try {
            callback();
        } catch (error) {
            console.error(`❌ Erro ao adicionar feature ${name}:`, error);
        }
    }
}

// ===================================
// Inicialização da Aplicação
// ===================================

// Criar instância da aplicação
const app = new DeforestationApp();

// Inicializar quando o DOM estiver pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => app.init());
} else {
    app.init();
}

// Expor API global (opcional, para testes no console)
window.DeforestationAPI = {
    version: app.version,
    calculator: calculator,
    dataManager: dataManager,
    getHistory: () => dataManager.getHistory(),
    getStats: () => dataManager.getHistoryStats(),
    exportData: () => dataManager.exportData(),
    clearHistory: () => dataManager.clearHistory()
};

console.log('💡 Dica: Use DeforestationAPI no console para acessar funcionalidades avançadas');
