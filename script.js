// Animações de entrada quando elementos ficam visíveis
document.addEventListener('DOMContentLoaded', function() {
    // Função para verificar se elemento está visível na tela
    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }

    // Função para adicionar animação de fade-in
    function animateOnScroll() {
        const elements = document.querySelectorAll('.concept-card, .step, .char-item, .app-item');
        
        elements.forEach(element => {
            if (isElementInViewport(element)) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    }

    // Inicializar elementos como invisíveis
    const animatedElements = document.querySelectorAll('.concept-card, .step, .char-item, .app-item');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    // Executar animação no scroll
    window.addEventListener('scroll', animateOnScroll);
    
    // Executar animação inicial
    setTimeout(animateOnScroll, 100);

    // Smooth scroll para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Efeito de hover nos cards
    const cards = document.querySelectorAll('.concept-card, .char-item, .app-item');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Efeito de parallax sutil no hero
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero-section');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });

    // Contador animado para demonstrar dinamismo
    function animateNumbers() {
        const numberElements = document.querySelectorAll('.step-number');
        numberElements.forEach((element, index) => {
            setTimeout(() => {
                element.style.animation = 'pulse 0.6s ease-in-out';
            }, index * 200);
        });
    }

    // Executar contador após um delay
    setTimeout(animateNumbers, 1000);

    // Adicionar estilo de pulse animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
        }
    `;
    document.head.appendChild(style);

    // Efeito de typing no título principal
    const mainTitle = document.querySelector('.main-title');
    if (mainTitle) {
        const originalText = mainTitle.textContent;
        mainTitle.textContent = '';
        
        let i = 0;
        function typeWriter() {
            if (i < originalText.length) {
                mainTitle.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        }
        
        setTimeout(typeWriter, 500);
    }

    // Adicionar indicador de progresso de leitura
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 4px;
        background: linear-gradient(90deg, #667eea, #764ba2);
        z-index: 9999;
        transition: width 0.3s ease;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });

    // Demonstração do Algoritmo de Dijkstra
    class DijkstraDemo {
        constructor() {
            // Grafo representado como lista de adjacência
            this.graph = {
                'A': [['B', 4], ['E', 2]],
                'B': [['A', 4], ['C', 3], ['F', 5]],
                'C': [['B', 3], ['D', 4], ['G', 3]],
                'D': [['C', 4], ['G', 1]],
                'E': [['A', 2], ['F', 1], ['H', 6]],
                'F': [['B', 5], ['E', 1], ['G', 2]],
                'G': [['C', 3], ['D', 1], ['F', 2], ['I', 4]],
                'H': [['E', 6], ['I', 3]],
                'I': [['H', 3], ['G', 4]]
            };
            
            this.distances = {};
            this.visited = new Set();
            this.currentVertex = null;
            this.steps = [];
            this.currentStep = 0;
            this.isRunning = false;
            
            this.initializeDemo();
        }
        
        initializeDemo() {
            // Inicializar distâncias
            Object.keys(this.graph).forEach(vertex => {
                this.distances[vertex] = vertex === 'A' ? 0 : Infinity;
            });
            
            // Gerar passos do algoritmo
            this.generateSteps();
            
            // Configurar event listeners
            document.getElementById('start-demo').addEventListener('click', () => this.startDemo());
            document.getElementById('next-step').addEventListener('click', () => this.nextStep());
            document.getElementById('reset-demo').addEventListener('click', () => this.resetDemo());
        }
        
        generateSteps() {
            // Simular execução do algoritmo para gerar passos
            const tempDistances = { ...this.distances };
            const tempVisited = new Set();
            const steps = [];
            
            steps.push({
                description: "Inicialização: Definir distância de A como 0 e todas as outras como infinito.",
                currentVertex: null,
                distances: { ...tempDistances },
                visited: new Set(tempVisited),
                highlightEdges: []
            });
            
            while (tempVisited.size < Object.keys(this.graph).length) {
                // Encontrar vértice não visitado com menor distância
                let minVertex = null;
                let minDistance = Infinity;
                
                Object.keys(this.graph).forEach(vertex => {
                    if (!tempVisited.has(vertex) && tempDistances[vertex] < minDistance) {
                        minDistance = tempDistances[vertex];
                        minVertex = vertex;
                    }
                });
                
                if (minVertex === null) break;
                
                steps.push({
                    description: `Selecionar vértice ${minVertex} (distância: ${tempDistances[minVertex]}) como atual.`,
                    currentVertex: minVertex,
                    distances: { ...tempDistances },
                    visited: new Set(tempVisited),
                    highlightEdges: []
                });
                
                // Atualizar distâncias dos vizinhos
                const neighbors = this.graph[minVertex];
                const updatedEdges = [];
                
                neighbors.forEach(([neighbor, weight]) => {
                    if (!tempVisited.has(neighbor)) {
                        const newDistance = tempDistances[minVertex] + weight;
                        if (newDistance < tempDistances[neighbor]) {
                            tempDistances[neighbor] = newDistance;
                            updatedEdges.push([minVertex, neighbor]);
                        }
                    }
                });
                
                if (updatedEdges.length > 0) {
                    steps.push({
                        description: `Atualizar distâncias dos vizinhos de ${minVertex}: ${updatedEdges.map(([from, to]) => `${to} = ${tempDistances[to]}`).join(', ')}.`,
                        currentVertex: minVertex,
                        distances: { ...tempDistances },
                        visited: new Set(tempVisited),
                        highlightEdges: updatedEdges
                    });
                }
                
                // Marcar como visitado
                tempVisited.add(minVertex);
                
                steps.push({
                    description: `Marcar vértice ${minVertex} como visitado.`,
                    currentVertex: null,
                    distances: { ...tempDistances },
                    visited: new Set(tempVisited),
                    highlightEdges: []
                });
            }
            
            steps.push({
                description: "Algoritmo concluído! Todas as distâncias mínimas foram encontradas.",
                currentVertex: null,
                distances: { ...tempDistances },
                visited: new Set(tempVisited),
                highlightEdges: []
            });
            
            this.steps = steps;
        }
        
        startDemo() {
            this.isRunning = true;
            this.currentStep = 0;
            document.getElementById('start-demo').disabled = true;
            document.getElementById('next-step').disabled = false;
            this.showStep();
        }
        
        nextStep() {
            if (this.currentStep < this.steps.length - 1) {
                this.currentStep++;
                this.showStep();
            }
            
            if (this.currentStep >= this.steps.length - 1) {
                document.getElementById('next-step').disabled = true;
            }
        }
        
        resetDemo() {
            this.isRunning = false;
            this.currentStep = 0;
            this.visited.clear();
            this.currentVertex = null;
            
            // Resetar distâncias
            Object.keys(this.graph).forEach(vertex => {
                this.distances[vertex] = vertex === 'A' ? 0 : Infinity;
            });
            
            // Resetar interface
            document.getElementById('start-demo').disabled = false;
            document.getElementById('next-step').disabled = true;
            document.getElementById('step-description').textContent = 'Clique em "Iniciar Demonstração" para começar';
            
            this.updateVisualization();
            this.updateTable();
        }
        
        showStep() {
            const step = this.steps[this.currentStep];
            
            // Atualizar descrição
            document.getElementById('step-description').textContent = step.description;
            
            // Atualizar estado
            this.currentVertex = step.currentVertex;
            this.distances = { ...step.distances };
            this.visited = new Set(step.visited);
            
            // Atualizar visualização
            this.updateVisualization(step.highlightEdges);
            this.updateTable();
        }
        
        updateVisualization(highlightEdges = []) {
            // Resetar todos os vértices
            Object.keys(this.graph).forEach(vertex => {
                const vertexElement = document.getElementById(`vertex-${vertex}`);
                if (vertexElement) {
                    vertexElement.classList.remove('current', 'visited', 'unvisited');
                    
                    if (vertex === this.currentVertex) {
                        vertexElement.classList.add('current');
                    } else if (this.visited.has(vertex)) {
                        vertexElement.classList.add('visited');
                    } else {
                        vertexElement.classList.add('unvisited');
                    }
                }
            });
            
            // Resetar todas as arestas
            document.querySelectorAll('.edge').forEach(edge => {
                edge.classList.remove('active', 'shortest-path');
            });
            
            // Destacar arestas específicas
            highlightEdges.forEach(([from, to]) => {
                // Encontrar e destacar a aresta correspondente
                document.querySelectorAll('.edge').forEach(edge => {
                    // Lógica para identificar a aresta correta baseada nas coordenadas
                    // Esta é uma implementação simplificada
                    edge.classList.add('active');
                });
            });
        }
        
        updateTable() {
            Object.keys(this.graph).forEach(vertex => {
                const row = document.querySelector(`tr[data-vertex="${vertex}"]`);
                if (row) {
                    const distanceCell = row.querySelector('.distance');
                    const visitedCell = row.querySelector('.visited');
                    
                    // Atualizar distância
                    const distance = this.distances[vertex];
                    distanceCell.textContent = distance === Infinity ? '∞' : distance;
                    
                    // Atualizar status de visitado
                    visitedCell.textContent = this.visited.has(vertex) ? 'Sim' : 'Não';
                    
                    // Destacar linha atual
                    row.classList.remove('current-vertex', 'visited-vertex');
                    if (vertex === this.currentVertex) {
                        row.classList.add('current-vertex');
                    } else if (this.visited.has(vertex)) {
                        row.classList.add('visited-vertex');
                    }
                    
                    // Animar mudanças de distância
                    if (this.currentStep > 0) {
                        const prevStep = this.steps[this.currentStep - 1];
                        if (prevStep.distances[vertex] !== this.distances[vertex]) {
                            distanceCell.classList.add('updated');
                            setTimeout(() => {
                                distanceCell.classList.remove('updated');
                            }, 1000);
                        }
                    }
                }
            });
        }
    }
    
    // Inicializar demonstração quando a página carregar
    if (document.getElementById('graph-svg')) {
        new DijkstraDemo();
    }
});

