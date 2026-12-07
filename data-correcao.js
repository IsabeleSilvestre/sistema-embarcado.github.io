/* Apoio à correção: justificativas-modelo e pontos essenciais das discursivas.
   As perguntas continuam em data-questoes.js, sem alteração.
   k = expressão procurada na resposta (sem acentos, minúsculas). Um ponto conta como coberto se qualquer alternativa aparecer. */

const JUSTIFICATIVAS = {
"a2v1-02":{
 model:"A alternativa C está correta.\n• analogRead(pinoPot) usa o ADC de 12 bits do ESP32 para ler a tensão do potenciômetro no pino 34 e devolve um número de 0 a 4095.\n• map(valorSensor, 0, 4095, 0, 255) converte esse número proporcionalmente para a faixa de 0 a 255 (regra de três).\n• analogWrite(pinoLED, brilho) usa o valor de 0 a 255 como ciclo de trabalho do PWM no pino 25: 0 = LED apagado, 255 = brilho máximo.\nResultado: girar o potenciômetro muda o brilho do LED. As demais estão erradas: map() não gera texto nem faz comunicação por SDA/SCL, analogRead() não retorna 0 a 255 e analogWrite() não mede luminosidade.",
 keys:[
  {t:"analogRead() lê a tensão analógica pelo ADC (0 a 4095)",k:"analogread.*(adc|4095|tensao|le |leitura|analog)|4095"},
  {t:"map() converte proporcionalmente 0–4095 para 0–255",k:"map.*(convert|proporc|escala|255|faixa|regra de tres)"},
  {t:"analogWrite() aplica o valor no PWM (ciclo de trabalho)",k:"pwm|ciclo de trabalho|duty"},
  {t:"Liga a causa ao efeito: potenciômetro controla o brilho do LED",k:"brilho|intensidade"}
 ]},
"a2v1-05":{
 model:"A alternativa C está correta.\n• SDA (Serial Data) é a linha de dados: por ela os bytes vão e voltam entre o ESP32 e os periféricos.\n• SCL (Serial Clock) é a linha de clock, gerada pelo mestre (ESP32), que sincroniza cada bit enviado na SDA. Por isso o I²C é síncrono.\n• Todos os dispositivos (LCD, sensor, RTC) ficam ligados às mesmas duas linhas. Cada um tem um endereço único (ex.: 0x27, 0x68). O mestre envia o endereço no início da comunicação e só o periférico com aquele endereço responde. Isso economiza pinos e fios.\nAs demais estão erradas: TX/RX são da UART, MOSI/MISO/SCLK/CS são do SPI, e o I²C não é sem fio.",
 keys:[
  {t:"SDA transporta os dados",k:"sda.{0,40}dado|dado.{0,40}sda"},
  {t:"SCL é o clock que sincroniza a comunicação",k:"scl.{0,40}(clock|relogio|sincron)|(clock|sincron).{0,40}scl"},
  {t:"Cada periférico tem um endereço único no barramento",k:"endereco"},
  {t:"Vários dispositivos compartilham as mesmas 2 linhas (economia de pinos)",k:"compartilh|mesmo barramento|mesmas linhas|duas linhas|2 linhas|varios dispositivos|economi"}
 ]},
"a2v1-07":{
 model:"A alternativa B está correta.\n• O ESP32 trabalha com nível lógico de 3,3 V. Aplicar 5 V direto em um GPIO ultrapassa a tensão máxima do pino e pode danificar o pino ou o microcontrolador inteiro.\n• Quando o sensor tem saída de 5 V, é preciso adequar o nível: divisor resistivo ou conversor de nível lógico (level shifter). Melhor ainda: usar um sensor que funcione em 3,3 V.\n• Os GPIOs também têm limite de corrente: não alimentam motores, bombas ou lâmpadas. Cargas maiores precisam de um circuito de acionamento (transistor, driver ou relé).\n• Respeitar níveis e limites evita queima, leituras erradas e reinicializações.\nAs demais estão erradas: os GPIOs não suportam 12 V, a corrente não é ilimitada e a tensão aplicada interfere, sim, no funcionamento.",
 keys:[
  {t:"O ESP32 usa lógica de 3,3 V",k:"3[,.]3"},
  {t:"5 V direto no GPIO pode danificar o pino ou o ESP32",k:"danific|queim|estrag|dano"},
  {t:"Usar adequação de nível (divisor resistivo / conversor de nível)",k:"divisor|conversor de nivel|level shift|adequa|nivel logico"},
  {t:"Respeitar o limite de corrente do GPIO (cargas maiores via driver/relé)",k:"corrente|driver|transistor|rele"}
 ]},
"a2v2-04":{
 model:"A alternativa B está correta.\n• Wire.h é a biblioteca do protocolo I²C no Arduino/ESP32. Ela usa as linhas SDA (dados) e SCL (clock).\n• Wire.begin() inicia o barramento I²C.\n• Wire.beginTransmission(0x27) começa uma transmissão destinada ao dispositivo de endereço 0x27, endereço comum dos módulos LCD I²C.\n• Wire.write() coloca na fila os dados a enviar, e Wire.endTransmission() envia e encerra a transmissão.\nAs demais estão erradas: Wire.h não configura Wi-Fi, não lê o ADC, não configura todos os GPIOs como saída e não usa TX/RX (isso é UART).",
 keys:[
  {t:"Wire.h é a biblioteca do I²C",k:"i2c|i²c|iic"},
  {t:"Usa SDA e SCL",k:"sda|scl"},
  {t:"beginTransmission(0x27) inicia a comunicação com o dispositivo de endereço 0x27",k:"endereco|0x27"},
  {t:"write() envia os dados e endTransmission() encerra/envia",k:"write|endtransmission|encerra|envia"}
 ]}
};

const CORRECAO = {
/* ---------- Prova A1 ---------- */
"a1v1-07":{pronta:"O hardware é a parte física: sensores, microcontrolador, atuadores e alimentação. O firmware é o software gravado na memória Flash que controla esse hardware: ele lê os sensores, aplica as regras e comanda os atuadores. A aplicação é o objetivo final, ou seja, o comportamento que o usuário percebe. Sem firmware o hardware não sabe o que fazer (o hardware é o corpo, o firmware é o cérebro).\nExemplo: em uma irrigação, o sensor de umidade do solo envia um sinal ao ESP32 (perceber). O firmware compara a leitura com um limite (pensar) e, se o solo estiver seco, liga a bomba por um relé (agir). Se eu alterar uma única linha, trocando o limite de 30% para 60%, a bomba passa a ligar muito mais vezes, sem mexer em nenhum fio. Uma mudança simples no código muda o comportamento físico do equipamento.",
 keys:[
  {t:"Hardware = parte física (sensores, MCU, atuadores)",k:"hardware.{0,80}(fisic|component|circuito|placa)|parte fisica"},
  {t:"Firmware = software gravado que controla o hardware",k:"firmware.{0,80}(controla|software|programa|grava|memoria|flash)"},
  {t:"Aplicação = função/comportamento final do sistema",k:"aplicacao|objetivo|funcao final|comportamento"},
  {t:"Exemplo com sensor E atuador",k:"(sensor).*(rele|motor|bomba|led|lampada|atuador|ventilador|buzzer|servo)|(rele|motor|bomba|led|lampada|atuador|ventilador|buzzer|servo).*(sensor)"},
  {t:"Mudar o código (ex.: um limite) muda o comportamento físico",k:"(alter|mud|trocar|modific).{0,60}(codigo|limite|valor|linha|firmware)|(codigo|limite).{0,60}(alter|mud|trocar|modific)"}
 ]},
"a1v1-08":{pronta:"Eu testaria uma coisa de cada vez, partindo do mais básico, e anotaria cada resultado.\n1) Alimentação: medir a tensão de 3,3 V/5 V e a corrente com tudo ligado. Uma fonte fraca causa reinicializações, leituras erradas e quedas de Wi-Fi ao mesmo tempo. Separar a alimentação do relé/motor da do ESP32.\n2) Sensor isolado: um programa mínimo que só lê o sensor e imprime no monitor serial. Verificar ligações, pino (ADC1 e não ADC2 com Wi-Fi ativo) e falhas de leitura.\n3) Atuador isolado: acionar o relé/motor por um programa simples. Verificar se o GPIO não é strapping pin e se há circuito de acionamento adequado. Ruído do motor pode gerar acionamentos falsos.\n4) Comunicação isolada: testar só o Wi-Fi, observar intensidade de sinal e reconexão.\n5) Firmware: juntar os módulos aos poucos, conferindo a lógica, os limites e o uso de delay() que trava o programa.\nComo só um fator muda por vez, sei exatamente qual parte causa cada sintoma.",
 keys:[
  {t:"Mudar/testar um fator por vez (isolar)",k:"um (de cada|por) vez|uma (coisa|parte|variavel) por vez|isolad|separad|individual"},
  {t:"Verificar a alimentação (tensão/corrente/fonte)",k:"aliment|fonte|tensao|corrente|bateria"},
  {t:"Testar o sensor sozinho (monitor serial, ligações, pino/ADC)",k:"monitor serial|serial\\.print|sensor.{0,60}(isolad|sozinho|separad|teste|verific)|adc"},
  {t:"Testar o atuador sozinho (relé/driver, pino)",k:"(atuador|rele|motor).{0,60}(isolad|sozinho|separad|teste|verific|driver)"},
  {t:"Testar a comunicação sem fio (sinal, reconexão)",k:"wi-?fi|comunicacao|sinal|reconect|conexao"},
  {t:"Revisar o firmware (lógica, delay, pinos)",k:"firmware|codigo|logica|delay|programa"}
 ]},
"a1v1-09":{pronta:"Testes que eu faria:\n• Funcionais: conferir cada requisito, por exemplo se o atuador liga no limite certo e dentro do tempo de resposta.\n• Situações de erro: desconectar o sensor, gerar leitura inválida, derrubar o Wi-Fi, e verificar se o sistema detecta a falha e entra em um estado seguro.\n• Estabilidade: deixar o sistema funcionando por horas ou dias (teste de longa duração) observando travamentos, reinicializações e uso de memória.\n• Alimentação: medir o consumo de corrente, testar variações e quedas de tensão e, se for a bateria, a autonomia.\n• Sensores: comparar com um instrumento de referência (acurácia) e repetir medições (precisão).\n• Atuadores: muitos ciclos de liga/desliga e verificação de aquecimento.\n• Comunicação: perda de sinal, reconexão, distância.\nCom os resultados calculo KPIs como taxa de falhas e disponibilidade.\nDocumentar é importante porque registra o que foi testado e em que condições, permite repetir o teste depois de uma mudança, compara versões, ajuda a achar a causa de falhas e serve de base para manutenção e certificação.",
 keys:[
  {t:"Testes funcionais (cada requisito/comportamento esperado)",k:"funcion|requisit"},
  {t:"Testes de falha/erro (sensor desconectado, queda de rede)",k:"erro|falha|desconect|queda|invalid"},
  {t:"Teste de longa duração / estabilidade",k:"longa dura|horas|dias|estabilidade|continu|travament|reinici"},
  {t:"Alimentação e consumo",k:"aliment|consumo|corrente|tensao|bateria"},
  {t:"Sensores, atuadores e comunicação",k:"(sensor|atuador|comunicacao|wi-?fi)"},
  {t:"Por que documentar (repetir, comparar, rastrear, manutenção)",k:"document|registr|relatorio|rastre|repetir|historico"}
 ]},
"a1v1-10":{pronta:"Resposta pessoal: descreva o projeto da sua equipe na ordem do fluxo de projeto, cobrindo cada item abaixo. Use números e nomes reais (pinos, sensores, limites).",
 keys:[
  {t:"Problema e objetivo do sistema",k:"problema|objetivo"},
  {t:"Componentes e a função do ESP32",k:"esp32|component"},
  {t:"Sensor(es) e atuador(es) usados",k:"sensor.*(atuador|rele|motor|bomba|led|buzzer|servo)|(atuador|rele|motor|bomba|led|buzzer|servo).*sensor"},
  {t:"Lógica do firmware (regra/condição)",k:"se |if|condic|limite|logica|firmware"},
  {t:"Dificuldades encontradas",k:"dificuldade|problema na|desafio|erro"},
  {t:"Teste de laboratório que comprova o funcionamento",k:"teste|testamos|simul"}
 ]},
"a1v2-07":{pronta:"Cada interface tem vantagens e limitações. Por isso a escolha depende dos requisitos: quantos fios e pinos estão disponíveis, quantos dispositivos serão ligados, a velocidade e a distância necessárias e a complexidade aceitável.\n• UART (TX/RX, assíncrona, sem clock, mesmo baud rate): simples e ponto a ponto. Aplicação: módulo GPS, módulo Bluetooth, monitor serial para depuração.\n• I²C (SDA/SCL, síncrono, endereços): só 2 fios para vários dispositivos, velocidade moderada e curta distância. Aplicação: display LCD, RTC e sensores no mesmo barramento.\n• SPI (MOSI/MISO/SCK/CS, síncrono): alta velocidade, mas precisa de mais fios e de um CS por periférico. Aplicação: cartão SD, leitor RFID MFRC522.\n• Wi-Fi/Bluetooth: sem fio e maior alcance, mas com mais consumo e complexidade. Aplicação: enviar dados a um dashboard (Wi-Fi) ou configurar pelo celular (Bluetooth).",
 keys:[
  {t:"A escolha depende dos requisitos (fios, velocidade, distância, nº de dispositivos)",k:"(depende|requisit|decisao).{0,120}(fio|velocidade|distancia|quantidade|pino)|(fio|velocidade|distancia|pinos).{0,120}(depende|requisit)"},
  {t:"UART: TX/RX, assíncrona + aplicação",k:"uart|tx.{0,10}rx"},
  {t:"I²C: SDA/SCL, endereços, poucos fios + aplicação",k:"i2c|i²c|sda"},
  {t:"SPI: MOSI/MISO/SCK/CS, alta velocidade + aplicação",k:"spi|mosi"},
  {t:"Sem fio (Wi-Fi/Bluetooth) e seu custo em consumo",k:"wi-?fi|bluetooth"}
 ]},
"a1v2-08":{pronta:"Eu faria um sistema local-first: tudo o que é essencial roda no próprio ESP32, sem depender da rede.\n• Decisões locais: ler os sensores, comparar com os limites gravados no firmware e acionar os atuadores (ciclo perceber → pensar → agir), além das proteções de segurança. Assim, a irrigação ou a ventilação continua funcionando mesmo sem Internet.\n• Armazenamento local: guardar as leituras e os eventos na memória (Flash/cartão SD) enquanto não há conexão.\n• Envio remoto só quando a rede voltar: o firmware tenta reconectar periodicamente e envia os históricos, os alarmes e as estatísticas para o servidor/dashboard (ESP32 → HTTP → PHP → MySQL → Grafana).\n• Configurações vindas da nuvem são opcionais: se não chegarem, o sistema usa os valores padrão.\nConclusão: a nuvem serve para monitorar e analisar, não para controlar a função crítica.",
 keys:[
  {t:"Controle essencial decidido localmente no ESP32",k:"local|no proprio esp32|no esp32|autonom|sem depender"},
  {t:"Sensor → comparação com limite → atuador (regra no firmware)",k:"limite|condic|regra|se .{0,40}(liga|aciona)|perceber"},
  {t:"Guardar dados localmente enquanto está sem rede (buffer)",k:"armazen|guard|salv|memoria|buffer|cartao|flash|fila"},
  {t:"Enviar histórico/alertas quando a conexão voltar",k:"(quando|assim que|ao).{0,40}(voltar|reconect|disponivel|conectar)|reconex|sincroniz"},
  {t:"O que vai para o remoto: histórico, gráficos, alertas, dashboard",k:"historic|dashboard|grafico|servidor|nuvem|alerta|banco"}
 ]},
"a1v2-09":{pronta:"O protótipo (placa de desenvolvimento, protoboard, jumpers, módulos prontos) serve para validar a ideia rápido. O produto precisa ser fabricado em escala com qualidade.\n• Custo: no protótipo cada módulo é caro; no produto a BOM é otimizada e, em escala, poucos reais por unidade viram muito dinheiro (R$ 10 × 100.000 = R$ 1.000.000).\n• Tamanho: placa de desenvolvimento e protoboard são grandes; o produto usa uma PCB própria com apenas o necessário, dentro de um gabinete.\n• Confiabilidade e montagem: jumpers soltam e têm mau contato; a PCB soldada é robusta e é projetada para montagem automatizada (DFM).\n• Alimentação e proteção elétrica: o produto precisa de fonte/regulador adequados, proteção contra surtos e inversão, vedação contra umidade e otimização de consumo.\n• Manutenção e testes: o produto exige testes de segurança, certificação (ANATEL, CE), conectores de manutenção e atualização de firmware.\nResumo: protótipo funcionando não é produto pronto.",
 keys:[
  {t:"Protótipo valida a ideia; produto é para escala",k:"valid|escala|serie"},
  {t:"Custo (BOM / custo unitário / economia em escala)",k:"custo|bom|barat|economia"},
  {t:"PCB própria e tamanho reduzido",k:"pcb|placa propria|placa de circuito|tamanho|compact"},
  {t:"Confiabilidade / montagem (jumpers x solda, DFM)",k:"jumper|mau contato|solda|confiab|montagem|dfm"},
  {t:"Alimentação e proteção elétrica",k:"aliment|protec|fonte|regulador|surto"},
  {t:"Testes, certificação e manutenção",k:"certific|anatel|teste|manutenc"}
 ]},
/* ---------- Banco de perguntas ---------- */
"banco-D1":{keys:[
  {t:"Interrupção pausa o fluxo e executa uma ISR curta",k:"isr|interrup"},
  {t:"attachInterrupt / IRAM_ATTR",k:"attachinterrupt|iram"},
  {t:"Tarefas concorrentes (tasks/FreeRTOS, dois núcleos)",k:"task|tarefa|nucleo|core|freertos"},
  {t:"Prioridade: a task mais prioritária executa primeiro",k:"priorid"},
  {t:"Prioridade mal definida atrasa a tarefa crítica (tempo real)",k:"atras|prazo|tempo real|critic|bloque|starv|nunca execut"}
 ]},
"banco-D2":{keys:[
  {t:"Light Sleep: RAM preservada, retorno rápido",k:"light.{0,120}(ram|rapid)"},
  {t:"Deep Sleep: CPU/RAM desligadas, consumo em µA, acorda como reinício",k:"deep.{0,120}(desliga|reinic|reset|micro|µa|ua|rtc|menor)"},
  {t:"Uso: dispositivos a bateria que medem periodicamente",k:"bateria|periodic|intervalo|autonomia"},
  {t:"Impacto: coleta e Wi-Fi/Bluetooth indisponíveis durante o sono",k:"(wi-?fi|bluetooth|comunicacao|conectividade).{0,80}(indispon|deslig|perde|interromp|reconect)|(indispon|deslig|perde|interromp).{0,80}(wi-?fi|bluetooth|comunicacao|conectividade)"},
  {t:"Ciclo acorda → mede → envia → dorme",k:"acorda|despert"}
 ]},
"banco-D4":{keys:[
  {t:"Watchdog (reinicia se o programa travar)",k:"watchdog|wdt"},
  {t:"Interrupções / timers em vez de delay() bloqueante",k:"interrup|timer|delay"},
  {t:"RTOS/tasks com prioridades ou divisão entre núcleos",k:"rtos|task|tarefa|nucleo|priorid"},
  {t:"Tratamento de erros (validar leituras, reconexão)",k:"erro|valid|verific|tratament|reconex"}
 ]},
"banco-D5":{keys:[
  {t:"GPIO envia sinal ao IN do relé; o relé comuta a carga",k:"(gpio|sinal|pino).{0,80}(rele|in\\b)|comut"},
  {t:"Contatos NO/NC (circuito da carga separado)",k:"\\bno\\b|\\bnc\\b|normalmente|contato"},
  {t:"A rede elétrica nunca vai direto ao GPIO; circuitos separados/isolados",k:"isol|separad|nunca|optoacopl"},
  {t:"Proteções: diodo de roda livre, transistor driver, optoacoplador",k:"diodo|transistor|optoacopl|driver"},
  {t:"Verificar tensão/corrente nominais; segurança (profissional)",k:"nominal|corrente|tensao|profission|choque|incendio"}
 ]},
"banco-D6":{keys:[
  {t:"A aplicação define o que é crítico nos requisitos",k:"aplicacao|depende|critic"},
  {t:"Dois exemplos de áreas diferentes",k:"(resid|lampada|casa|domest).*(automo|carro|drone|medic|industr|aero)|(automo|carro|drone|medic|industr|aero).*(resid|lampada|casa|domest|brinquedo)"},
  {t:"Compara custo",k:"custo|barat|caro"},
  {t:"Compara consumo e desempenho",k:"consumo|bateria|desempenho|process"},
  {t:"Compara confiabilidade e tempo de resposta",k:"confiab|seguranca|tempo de resposta|tempo real|latencia"}
 ]},
"banco-D7":{keys:[
  {t:"Hardware: MCU de baixo consumo, regulador/fonte, componentes",k:"regulador|baixo consumo|fonte|led de|component"},
  {t:"Firmware: modos sleep / desligar Wi-Fi quando não usa",k:"sleep|dormir|economia|deslig"},
  {t:"Despertar por timer/interrupção em vez de delay",k:"timer|interrup|despert|delay"},
  {t:"Medir o consumo de corrente",k:"medir|corrente|consumo"},
  {t:"Lab ≠ produto: PCB, proteção, certificação, testes",k:"pcb|certific|produto|protec|teste"}
 ]},
"banco-D8":{keys:[
  {t:"Trade-off: ganhar em uma característica perde em outra",k:"trade|ganh|perd|equilibr|prejudic|compromisso"},
  {t:"Decidir pelos requisitos da aplicação",k:"requisit|aplicacao|necessidade"},
  {t:"Considerar custo (e escala)",k:"custo|preco|escala"},
  {t:"Considerar consumo/bateria",k:"consumo|bateria|energia"},
  {t:"Mais desempenho não é automaticamente melhor",k:"nao.{0,40}(melhor|necessar)|desnecess|sobra|superdimens"}
 ]},
"banco-D12":{keys:[
  {t:"Funcional = o que o sistema faz",k:"funcional.{0,60}(faz|funcao|acao|o que)"},
  {t:"Não funcional = como/restrições (consumo, custo, tempo, segurança)",k:"nao funcional.{0,80}(como|restric|consumo|custo|tempo|segur|qualidade)"},
  {t:"Exemplo de funcional",k:"(ex|exemplo).{0,80}(ligar|detectar|medir|acionar|abrir|enviar)"},
  {t:"Exemplo de não funcional",k:"\\d+ ?(ms|s|segundo|mah|ma|reais|r\\$|%)|pouca energia|baixo custo"}
 ]},
"banco-D13":{keys:[
  {t:"Interrupção reage a um evento sem esperar",k:"interrup.{0,80}(evento|reage|imediat|isr)"},
  {t:"delay() bloqueia o programa",k:"delay.{0,60}(bloque|trava|para|espera)"},
  {t:"Timer de hardware gera eventos periódicos precisos sem bloquear",k:"timer.{0,80}(periodic|preciso|sem bloque|contador|interrup)"},
  {t:"80 MHz / 80 = 1 MHz",k:"1 ?mhz"},
  {t:"1 tick = 1 µs",k:"1 ?(µs|us|micro)"}
 ]},
"banco-D14":{keys:[
  {t:"Sensor mede e o ESP32 lê/processa",k:"sensor.{0,80}esp32|esp32.{0,40}(le|ler|process)"},
  {t:"Envia por Wi-Fi / HTTP",k:"wi-?fi|http"},
  {t:"PHP/servidor recebe",k:"php|servidor|apache"},
  {t:"MySQL armazena",k:"mysql|banco de dados"},
  {t:"Grafana consulta e exibe em painéis",k:"grafana.{0,80}(exib|mostr|painel|grafico|dashboard|visualiz)|(painel|dashboard|grafico)"}
 ]},
"banco-D15":{keys:[
  {t:"CAPEX = investimento único/inicial",k:"capex.{0,80}(unic|inicial|investiment|projeto)"},
  {t:"OPEX = custo contínuo de operação",k:"opex.{0,80}(contin|operac|recorrent|mensal|manuten)"},
  {t:"Payback = tempo para recuperar o investimento",k:"payback.{0,60}(tempo|recuper)"},
  {t:"Custo unitário = custo total / quantidade",k:"unitario.{0,60}(total|quantidade|dividid|/)"},
  {t:"ROI = 50%",k:"50 ?%"}
 ]},
"banco-D16":{keys:[
  {t:"Tempo entre a ideia/desenvolvimento e o lançamento",k:"tempo.{0,60}(lanc|mercado|chegar)"},
  {t:"Chegar antes conquista mercado/vantagem competitiva",k:"antes|primeiro|concorr|vantagem|conquist"},
  {t:"Equilíbrio com custo/qualidade (decisão de negócio)",k:"custo|qualidade|decisao|negocio|investir"}
 ]},
"banco-D17":{keys:[
  {t:"Wi-Fi e Bluetooth integrados",k:"wi-?fi|bluetooth"},
  {t:"Mais processamento (32 bits, 240 MHz, dual core)",k:"32 ?bits|240|dual|process|nucleo"},
  {t:"ADC2 não funciona com Wi-Fi (usar ADC1)",k:"adc ?2|adc ?1"},
  {t:"GPIO 34–39 só entrada; 6–11 ligados à Flash",k:"34|6 ?(a|-|–) ?11|flash|so entrada|somente entrada"},
  {t:"Strapping pins (0, 2, 5, 12, 15) e lógica 3,3 V",k:"strapping|boot|3[,.]3"}
 ]},
"banco-D18":{keys:[
  {t:"Microcontrolador: CPU + memória + E/S + timers em um chip",k:"(microcontrolador|mcu).{0,120}(memoria|e/s|perifer|integrad|um (unico )?chip)"},
  {t:"Microprocessador: só a CPU, precisa de chips externos",k:"microprocessador.{0,120}(so|apenas|somente|extern|cpu)"},
  {t:"MCU no embarcado: menor custo, tamanho e consumo",k:"custo|tamanho|consumo|compact|barat"}
 ]},
"banco-D19":{keys:[
  {t:"Firmware: software gravado na memória que controla o hardware",k:"firmware.{0,100}(controla|grava|memoria|hardware)"},
  {t:"Embarcado: função específica/dedicada",k:"especific|dedicad"},
  {t:"Computador: uso geral, vários programas",k:"geral|varios programas|diversos programas|flexib|multiplos"},
  {t:"Embarcado otimizado para custo/consumo; exemplos",k:"custo|consumo|micro-?ondas|roteador|exemplo"}
 ]},
"banco-D20":{keys:[
  {t:"Começa pelo problema e pelos requisitos",k:"problema.{0,40}requisit"},
  {t:"Arquitetura → hardware + firmware",k:"arquitetura"},
  {t:"Protótipo → testes → produto",k:"prototipo.{0,40}teste|teste.{0,40}produto"},
  {t:"Se os testes falham, volta a etapas anteriores (não linear)",k:"volta|retorn|anterior|nao (e )?linear|itera"}
 ]},
"banco-D22":{keys:[
  {t:"Não necessariamente",k:"nao"},
  {t:"Mais funções = mais hardware, firmware e testes",k:"hardware|firmware|teste|codigo|component"},
  {t:"Mais custo, tempo de desenvolvimento e complexidade",k:"custo|tempo|complex"},
  {t:"Mais pontos de falha / menos confiabilidade",k:"falha|confiab|erro|manuten"}
 ]},
"banco-D24":{keys:[
  {t:"Digital: estados discretos (0/1)",k:"digital.{0,60}(0|1|discret|liga|dois)"},
  {t:"Analógico: varia continuamente",k:"analogic.{0,60}(contin|varia|qualquer valor|infinit)"},
  {t:"ADC converte tensão analógica em número (12 bits no ESP32)",k:"adc.{0,80}(convert|digital|numero|12)"},
  {t:"U = R × I (Lei de Ohm)",k:"u ?= ?r|v ?= ?r|ohm"},
  {t:"P = U × I",k:"p ?= ?(u|v)"}
 ]},
"banco-D25":{keys:[
  {t:"BOM = lista de componentes e custos",k:"bom.{0,60}(lista|material|component)|bill of materials"},
  {t:"DFM = projetar para facilitar a fabricação",k:"dfm.{0,60}(fabric|manufat|produc)|design for manufactur"},
  {t:"Economia de escala",k:"escala"},
  {t:"R$ 5 × 100.000 = R$ 500.000",k:"500[.]?000|500 mil|meio milh"}
 ]},
"banco-D26":{keys:[
  {t:"DHT11: temperatura e umidade (digital)",k:"dht"},
  {t:"BMP180: pressão/temperatura, I²C",k:"bmp|pressao"},
  {t:"Sensor de chuva: saída analógica e digital",k:"chuva"},
  {t:"Umidade do solo: A0 proporcional, D0 limiar ajustável",k:"a0|d0|solo"},
  {t:"RFID MFRC522: SPI, 13,56 MHz",k:"rfid|mfrc|rc522|13[,.]56"}
 ]},
"banco-D27":{keys:[
  {t:"ESP32 conectado ao Wi-Fi hospeda um servidor (WebServer)",k:"webserver|servidor|server"},
  {t:"Rotas/endereços que ligam e desligam (server.on)",k:"rota|server\\.on|url|endereco|link|botao"},
  {t:"handleClient() processa as requisições no loop",k:"handleclient|requisi|loop"},
  {t:"A rota aciona o GPIO do LED/relé (digitalWrite)",k:"digitalwrite|gpio|pino"}
 ]},
"banco-D28":{keys:[
  {t:"Hardware: sensor, motor/atuador, bateria, regulador",k:"motor|bateria|sensor|regulador|atuador"},
  {t:"Firmware: controle, detecção de falhas, economia de energia",k:"firmware|falha|economia|sleep"},
  {t:"Comunicação: Bluetooth, Wi-Fi ou ambos",k:"bluetooth|wi-?fi"},
  {t:"Produto: custo, tamanho, autonomia, segurança",k:"custo|tamanho|autonomia|seguranca"}
 ]}
};
