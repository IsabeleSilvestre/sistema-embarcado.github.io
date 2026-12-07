/* Flashcards montados só com frases que já estão no material. */
const DECKS = {
  mapa:"Mapa de revisão (Guia de Revisão)",
  mini:"Mini resumo (Material de Estudo)",
  form:"Fórmulas (Resumo para a prova)",
  pega:"Pegadinhas (Resumo para a prova)",
  rel:"Perguntas-relâmpago (Resumo para a prova)",
  esp:"ESP32 (Apostila e guias)",
  plat:"Plataformas e projeto (Aulas 2 a 5)"
};
const CARDS = [
/* Mapa de revisão para a véspera — Guia de Revisão p. 8 */
{d:"mapa",f:"Firmware",b:"Software que controla o hardware"},
{d:"mapa",f:"Ciclo",b:"Sensor percebe, microcontrolador decide, atuador age"},
{d:"mapa",f:"Timer",b:"Tempo preciso sem bloquear o programa"},
{d:"mapa",f:"Dual core",b:"Distribuição de tarefas entre dois núcleos"},
{d:"mapa",f:"UART",b:"TX/RX, assíncrona e mesmo baud rate"},
{d:"mapa",f:"I2C",b:"SDA/SCL e vários endereços no mesmo barramento"},
{d:"mapa",f:"SPI",b:"Alta velocidade, quatro sinais principais e seleção CS"},
{d:"mapa",f:"IoT",b:"Objetos conectados coletando e trocando dados"},
{d:"mapa",f:"Relé",b:"Sinal pequeno comandando carga maior"},

/* Mini resumo — Material de Estudo p. 8 */
{d:"mini",f:"Sistema embarcado (definição curta)",b:"Hardware + software dedicado a função específica dentro de outro equipamento."},
{d:"mini",f:"MCU × microprocessador",b:"MCU = CPU + memória + E/S + timers em 1 chip.\nMicroprocessador = só CPU."},
{d:"mini",f:"Fluxo de projeto",b:"Problema → requisitos → arquitetura → HW+FW → protótipo → testes → produto (testes falham = volta)."},
{d:"mini",f:"Funcional × não funcional",b:"Funcional = o que faz.\nNão funcional = como (consumo, custo, tempo, segurança)."},
{d:"mini",f:"Protótipo × produto",b:"Protótipo valida a ideia. Produto exige PCB, certificação, DFM e BOM otimizada."},
{d:"mini",f:"CAPEX × OPEX",b:"CAPEX = único, inicial.\nOPEX = contínuo."},
{d:"mini",f:"Grandezas e sinais",b:"U = R·I; P = U·I.\nDigital = 0/1. Analógico = contínuo (ADC converte)."},
{d:"mini",f:"Cuidados com pinos do ESP32",b:"ADC2 ✗ com Wi-Fi (use ADC1); GPIO 34/35/36/39 = só entrada; GPIO 6–11 = Flash (evitar); strapping: 0, 2, 5, 12, 15."},
{d:"mini",f:"Interrupção (resumo)",b:"Reage a evento, ISR curta. delay() bloqueia."},
{d:"mini",f:"Timer: 80 MHz e prescaler 80",b:"80 MHz / 80 = 1 MHz → 1 tick = 1 µs."},
{d:"mini",f:"Ordem dos modos de sleep",b:"Active > Modem > Light (~0,8 mA, RAM ativa, retorno rápido) > Deep (µA, parece reboot) > Hibernation (~2,5 µA)."},
{d:"mini",f:"Fluxo IoT",b:"Sensor → ESP32 → HTTP → PHP → MySQL (guarda) → Grafana (mostra)."},

/* Fórmulas — Resumo p. 9 */
{d:"form",f:"Energia",b:"E = P × t (W × h = Wh)\nEx.: 0,5 W × 24 h = 12 Wh"},
{d:"form",f:"Latência total",b:"Soma dos tempos das etapas do caminho crítico\nEx.: 10 + 5 + 15 + 10 = 40 ms"},
{d:"form",f:"Taxa de falhas",b:"falhas / operações × 100\nEx.: 50 falhas em 10.000 operações = 0,5%"},
{d:"form",f:"Disponibilidade",b:"(tempo total − indisponível) / tempo total × 100\nEx.: 100 h previstas e 5 h paradas = 95%"},
{d:"form",f:"Variação percentual",b:"(novo − antigo) / antigo × 100\nEx.: 100 → 160 produtos/hora = 60%"},
{d:"form",f:"Benefício líquido",b:"benefício/economia − custos operacionais\nEx.: R$ 1.000 − R$ 400 = R$ 600/mês"},
{d:"form",f:"ROI",b:"(benefícios − investimento) / investimento × 100\nEx.: R$ 10.000 e R$ 13.000 = 30%"},
{d:"form",f:"Payback",b:"investimento / benefício líquido periódico\nEx.: R$ 12.000 / (2.000 − 500) = 8 meses"},

/* Pegadinhas — Resumo p. 9 */
{d:"pega",f:"Precisão = acurácia?",b:"Não. Consistência não garante proximidade do valor real."},
{d:"pega",f:"Falhar pouco = alta disponibilidade?",b:"Não. A recuperação pode demorar."},
{d:"pega",f:"ROI positivo = análise completa?",b:"Não. Período, fluxo de caixa, custos e critérios importam."},
{d:"pega",f:"Payback curto = bom sistema?",b:"Não. Segurança, confiabilidade e desempenho também contam."},
{d:"pega",f:"Protótipo funcionando = produto pronto?",b:"Não. Faltam fabricação, testes, certificação, logística e suporte."},
{d:"pega",f:"Mais desempenho = melhor escolha?",b:"Não. Pode aumentar energia, preço e complexidade."},
{d:"pega",f:"O dashboard cria qualidade?",b:"Não por si só; ele torna indicadores observáveis."},

/* Perguntas-relâmpago — Resumo p. 10 */
{d:"rel",f:"Por que o mesmo hardware não serve para todos os produtos?",b:"Porque aplicações têm requisitos e prioridades diferentes: custo, energia, desempenho, segurança, conectividade, escala e prazo."},
{d:"rel",f:"O que é trade-off?",b:"Melhorar uma característica pode piorar outra; projetar é buscar equilíbrio adequado aos requisitos."},
{d:"rel",f:"Quando Arduino é suficiente?",b:"Em controles simples, baixo custo, poucos recursos e sem necessidade de conectividade nativa."},
{d:"rel",f:"Quando escolher ESP32?",b:"Quando se deseja um MCU potente com Wi-Fi/Bluetooth para IoT, sensores e controle conectado."},
{d:"rel",f:"Quando Raspberry Pi faz sentido?",b:"Quando a aplicação exige Linux, multitarefa, interface rica, processamento de imagem, servidor ou bibliotecas complexas."},
{d:"rel",f:"20 falhas em 5.000 operações representam qual taxa?",b:"20/5.000 × 100 = 0,4%."},
{d:"rel",f:"Sistema previsto para 200 h, parado por 4 h: disponibilidade?",b:"(200 − 4)/200 × 100 = 98%."},
{d:"rel",f:"Investimento de R$ 6.000 e benefício líquido de R$ 1.000/mês: Payback?",b:"6 meses."},
{d:"rel",f:"Investimento de R$ 20.000 e benefícios de R$ 25.000 no período: ROI?",b:"(25.000 − 20.000)/20.000 × 100 = 25%."},

/* ESP32 — Apostila Guia ESP32, E-book IoT, Guia de Programação */
{d:"esp",f:"Quantos canais ADC tem o ESP32 e de quantos bits?",b:"18 canais analógicos ADC de 12 bits."},
{d:"esp",f:"Canais DAC do ESP32",b:"2 canais DAC de 8 bits: DAC1 (GPIO 25) e DAC2 (GPIO 26). Convertem sinais digitais em analógicos."},
{d:"esp",f:"GPIO0 e GPIO2 (strapping)",b:"Definem o modo de boot. Operação normal: GPIO0 em nível alto. Gravação: nível baixo em ambos."},
{d:"esp",f:"GPIO12 (strapping)",b:"Tensão do LDO interno: nível alto = 1,8 V; nível baixo = 3,3 V (necessária na maioria das aplicações)."},
{d:"esp",f:"GPIO5 e GPIO15 (strapping)",b:"GPIO5: timing do SDIO Slave (SD cards, junto com GPIO15).\nGPIO15: se estiver em nível baixo, o chip não gera log de depuração na inicialização."},
{d:"esp",f:"attachInterrupt(PINO, FUNÇÃO, MODO) — modos",b:"RISING (borda de subida), FALLING (borda de descida), LOW (nível baixo), HIGH (nível alto), CHANGE (mudança de nível)."},
{d:"esp",f:"Sintaxe da função de interrupção no ESP32",b:"void IRAM_ATTR nomeDaFunção() { … }"},
{d:"esp",f:"Timers de hardware do ESP32",b:"2 ou 4, dependendo do modelo; genéricos de 64 bits (54 bits no ESP32-C3), pré-escalonador de 16 bits, contagem progressiva ou regressiva, recarga automática."},
{d:"esp",f:"Como o Deep Sleep pode ser acordado?",b:"Por timers, eventos externos, pelo ULP Coprocessor e pelos pinos touch."},
{d:"esp",f:"Hibernation",b:"Desliga CPU, RAM e a maior parte do RTC; só um timer RTC e alguns GPIO RTC ficam ativos. Não é possível armazenar dados. ~2,5 µA."},
{d:"esp",f:"Pinos touch e função de leitura",b:"T0(GPIO4) T1(GPIO0) T2(GPIO2) T3(GPIO15) T4(GPIO13) T5(GPIO12) T6(GPIO14) T7(GPIO27) T8(GPIO33) T9(GPIO32).\ntouchRead(número do GPIO) — ex.: touchRead(15) lê o T3."},
{d:"esp",f:"Velocidades do I2C",b:"Standard mode 100 kbps; fast mode 400 kbps; high-speed 3,4 Mbps e ultra-fast 5 Mbps (não compatíveis com todos os dispositivos)."},
{d:"esp",f:"Limitações do SPI (Guia de Programação)",b:"Não tem confirmação de recebimento e não suporta endereçamento de dispositivos (seleciona por SS/CS)."},
{d:"esp",f:"RFID MFRC522",b:"Chip da NXP, comunicação sem contato a 13,56 MHz, cartões padrão Mifare; usa SPI."},
{d:"esp",f:"DHT11",b:"Temperatura de 0 a 50 °C e umidade de 20 a 90%; termistor NTC + sensor HR202; sinal serial de uma via (digital)."},
{d:"esp",f:"Módulo relé de 2 canais (e-book)",b:"Carga nominal 10A/250VAC, 10A/125VAC, 10A/30VDC; VCC no Vin (5 V), GND, IN1/IN2; LED por canal."},

/* Plataformas e projeto */
{d:"plat",f:"Plataforma embarcada",b:"Conjunto de recursos de hardware e software para executar funções específicas: processador/microcontrolador, memória, E/S, comunicação, sensores, atuadores e firmware/software de controle."},
{d:"plat",f:"Arduino Uno (ATmega328P)",b:"8 bits, 16 MHz; 32 KB Flash; 2 KB SRAM; 1 KB EEPROM; 14 pinos digitais (6 PWM); 6 entradas analógicas; UART/I²C/SPI; sem Wi-Fi/BLE nativos."},
{d:"plat",f:"ESP32 clássico",b:"32 bits, até 240 MHz; Wi-Fi e Bluetooth integrados; GPIOs, ADC, PWM, temporizadores, UART/I²C/SPI; IoT, automação, monitoramento remoto."},
{d:"plat",f:"Raspberry Pi",b:"SBC (computador de placa única), normalmente 64 bits; roda sistema operacional completo como Linux; visão computacional, servidor local, interface e IA na borda; maior consumo, custo e complexidade."},
{d:"plat",f:"Aplicação × principal preocupação",b:"Smartwatch: consumo e tamanho · Drone: tempo de resposta · Robô: processamento e sensores · Automóvel: segurança e confiabilidade · IoT: conectividade e consumo · Equip. médico: segurança e precisão · Eletrodoméstico: custo e simplicidade"},
{d:"plat",f:"Economia de escala (exemplo das aulas)",b:"R$ 10 × 100.000 unidades = R$ 1.000.000 de economia."},
{d:"plat",f:"Time to market (exemplo)",b:"Empresa B lança em 8 meses, empresa A em 18: B pode conquistar o mercado antes. \"Em tecnologia, tempo também é dinheiro.\""},
{d:"plat",f:"KPI",b:"Indicador-chave de desempenho. Deve estar ligado ao objetivo do projeto, ser mensurável e apoiar uma decisão."},
{d:"plat",f:"Categorias de indicadores",b:"Técnicos (latência) · Operacionais (produtividade) · Confiabilidade (taxa de falhas) · Energia (kWh/mês) · Financeiros (ROI e Payback)."},
{d:"plat",f:"Estudo de caso — iluminação inteligente",b:"Investimento R$ 8.000; economia R$ 1.000/mês; custo R$ 200/mês → benefício líquido R$ 800; Payback 10 meses; ROI em 12 meses 20%."},
{d:"plat",f:"Ciclo de vida: o que avaliar em cada fase",b:"Planejamento: objetivos, custos, metas, indicadores · Desenvolvimento: consumo, processamento, precisão, desempenho · Implementação: funcionamento, integração, resultados iniciais · Operação: disponibilidade, falhas, produtividade, economia · Avaliação: ROI, Payback, objetivos."}
];
