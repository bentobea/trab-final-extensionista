document.addEventListener('DOMContentLoaded', () => {
  // --- Dados de alunos ---
  const alunos = [
    { nome: "Maria Eduarda Cavalcantte", serie:"6º Ano", ensino:"Fundamental", comportamento:"Maria Eduarda é uma aluna dedicada, atenciosa e participativa em sala de aula. Demonstra ótimo desempenho acadêmico, cumpre suas atividades com responsabilidade e mantém postura respeitosa com colegas e professores, sendo exemplo positivo para a turma.", notas:{"Português":10,"Inglês":8,"Arte":10,"Educação Física":10,"Matemática":8,"História":10,"Geografia":9,"Filosofia":7}, fotos:["img02.jpg"]},
    { nome: "João Alves Bittencourt", serie:"6º Ano", ensino:"Fundamental", comportamento:"João Alves demonstra potencial, mas ainda precisa melhorar sua concentração e organização durante as aulas. Participa quando estimulado, porém deve manter maior comprometimento com as atividades.", notas:{"Português":8,"Inglês":5,"Arte":9,"Educação Física":9,"Matemática":8,"História":7,"Geografia":6,"Filosofia":5}, fotos:["img01.jpg"]},
    { nome: "Ana Clara Souza", serie:"6º Ano", ensino:"Fundamental", comportamento:"Ana Clara é aplicada, organizada e demonstra interesse constante pelos estudos.", notas:{"Português":9,"Inglês":9,"Arte":8,"Educação Física":10,"Matemática":7,"História":8,"Geografia":9,"Filosofia":8}, fotos:["iimg06.jpg"]},
    { nome: "Pedro Henrique Lima", serie:"6º Ano", ensino:"Fundamental", comportamento:"Pedro é criativo e participativo, mas precisa melhorar a atenção durante explicações e manter foco nas tarefas.", notas:{"Português":7,"Inglês":6,"Arte":10,"Educação Física":9,"Matemática":6,"História":7,"Geografia":6,"Filosofia":6}, fotos:["img02.jpg"]},
    { nome: "Beatriz Martins", serie:"6º Ano", ensino:"Fundamental", comportamento:"Beatriz demonstra entusiasmo e curiosidade pelos conteúdos, respeitando colegas e professores.", notas:{"Português":9,"Inglês":8,"Arte":9,"Educação Física":10,"Matemática":8,"História":9,"Geografia":9,"Filosofia":7}, fotos:["img20.jpg"]},
    { nome: "Lucas Fernandes", serie:"6º Ano", ensino:"Fundamental", comportamento:"Lucas é esforçado e responsável, mas precisa se concentrar mais em algumas matérias.", notas:{"Português":7,"Inglês":6,"Arte":8,"Educação Física":9,"Matemática":6,"História":7,"Geografia":7,"Filosofia":5}, fotos:["img05.jpg"]},
    { nome: "Gabriela Ribeiro", serie:"6º Ano", ensino:"Fundamental", comportamento:"Gabriela se envolve com as atividades e demonstra boa postura em sala de aula.", notas:{"Português":8,"Inglês":7,"Arte":10,"Educação Física":10,"Matemática":8,"História":9,"Geografia":8,"Filosofia":7}, fotos:["gabriela.jpg"]},
    { nome: "Rafael Costa", serie:"6º Ano", ensino:"Fundamental", comportamento:"Rafael tem bom desempenho em atividades práticas, mas precisa participar mais das discussões.", notas:{"Português":7,"Inglês":6,"Arte":9,"Educação Física":10,"Matemática":7,"História":6,"Geografia":6,"Filosofia":6}, fotos:["img03.jpg"]},
    { nome: "Isabela Santos", serie:"6º Ano", ensino:"Fundamental", comportamento:"Isabela é estudiosa e respeitosa, destacando-se em trabalhos em grupo e apresentações.", notas:{"Português":9,"Inglês":9,"Arte":9,"Educação Física":10,"Matemática":8,"História":9,"Geografia":9,"Filosofia":8}, fotos:["img09.jpg"]},
    { nome: "Matheus Oliveira", serie:"6º Ano", ensino:"Fundamental", comportamento:"Matheus precisa se empenhar mais nas atividades escritas e manter a disciplina durante as aulas.", notas:{"Português":6,"Inglês":5,"Arte":8,"Educação Física":9,"Matemática":6,"História":6,"Geografia":5,"Filosofia":5}, fotos:["img10.jpg"]},
    { nome: "Larissa Pereira", serie:"6º Ano", ensino:"Fundamental", comportamento:"Larissa demonstra grande interesse em aprender e participa de forma ativa nas aulas, ajudando os colegas.", notas:{"Português":10,"Inglês":9,"Arte":10,"Educação Física":10,"Matemática":9,"História":10,"Geografia":9,"Filosofia":8}, fotos:["img11.jpg"]},
    { nome: "Vitor Hugo Almeida", serie:"6º Ano", ensino:"Fundamental", comportamento:"Vitor é esforçado, mas ainda precisa se concentrar mais e organizar melhor suas tarefas.", notas:{"Português":7,"Inglês":6,"Arte":9,"Educação Física":9,"Matemática":7,"História":6,"Geografia":6,"Filosofia":5}, fotos:["img12.jpg"]}
  ];

  // --- DOM Elements ---
  const selectAluno = document.getElementById('alunoSelect');
  const relatorioSection = document.getElementById('relatorioSection');
  const nomeAlunoEl = document.getElementById('nomeAluno');
  const serieAlunoEl = document.getElementById('serieAluno');
  const ensinoAlunoEl = document.getElementById('ensinoAluno');
  const comportamentoAlunoEl = document.getElementById('comportamentoAluno');
  const fotosDiv = document.getElementById('fotosAtividades');
  const pdfButtonContainer = document.getElementById('pdfButtonContainer');
  const btnPDF = document.getElementById('btnPDF');
  let chartInstance = null;

  // Preencher select
  alunos.forEach((aluno, i) => {
    const opt = document.createElement('option');
    opt.value = i;
    opt.textContent = aluno.nome;
    selectAluno.appendChild(opt);
  });

  // Evento select
  selectAluno.addEventListener('change', () => {
    const idx = selectAluno.value;
    if (!idx && idx !== 0) { relatorioSection.classList.add('hidden'); pdfButtonContainer.classList.add('hidden'); return; }
    const aluno = alunos[Number(idx)];

    nomeAlunoEl.textContent = aluno.nome;
    serieAlunoEl.textContent = aluno.serie;
    ensinoAlunoEl.textContent = aluno.ensino;
    comportamentoAlunoEl.textContent = aluno.comportamento;

    // Fotos
    fotosDiv.innerHTML = '';
    aluno.fotos.forEach(src => {
      const img = document.createElement('img');
      img.src = src;
      img.alt = 'foto atividade';
      img.onerror = () => { img.style.opacity = '0.6'; img.alt = 'imagem não encontrada'; };
      fotosDiv.appendChild(img);
    });

    relatorioSection.classList.remove('hidden');

    // Gráfico
    const ctx = document.getElementById('chartNotas').getContext('2d');
    if (chartInstance) chartInstance.destroy();
    chartInstance = new Chart(ctx, {
      type:'bar',
      data: {
        labels:Object.keys(aluno.notas),
        datasets:[{ label:'Notas', data:Object.values(aluno.notas), backgroundColor:['#4e73df','#d298e9','#f6c23e','#36b9cc','#ff6f61','#eca062','#dd57b5','#a980eb'] }]
      },
      options:{ scales:{ y:{ beginAtZero:true, max:10 } }, plugins:{ legend:{ display:false } }, responsive:true }
    });

    pdfButtonContainer.classList.remove('hidden');
  });

  // Gerar PDF
  btnPDF.addEventListener('click', async () => {
    btnPDF.disabled = true; btnPDF.textContent = 'Gerando PDF...';
    const canvas = await html2canvas(relatorioSection, { scale:2, useCORS:true });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new window.jspdf.jsPDF({ orientation:'portrait', unit:'pt', format:'a4' });
    const pageW = pdf.internal.pageSize.getWidth();
    const imgH = (canvas.height*pageW)/canvas.width;
    pdf.addImage(imgData,'PNG',0,0,pageW,imgH);
    const fileName = (nomeAlunoEl.textContent || 'relatorio_aluno').replace(/\s+/g,'_');
    pdf.save(`${fileName}.pdf`);
    btnPDF.disabled=false; btnPDF.textContent='Gerar PDF';
  });

  // --- Chat básico ---
const chatBox = document.getElementById('chatBox');
const chatInput = document.getElementById('chatInput');
const sendChatBtn = document.getElementById('sendChatBtn');

sendChatBtn.addEventListener('click', () => {
  const text = chatInput.value.trim();
  if (text === '') return;

  // Alterna entre "pai" e "professor" para visual colorido
  const messageEl = document.createElement('div');
  messageEl.classList.add('message');
  messageEl.classList.add(Math.random() > 0.5 ? 'pai' : 'professor');
  messageEl.textContent = text;

  chatBox.appendChild(messageEl);
  chatBox.scrollTop = chatBox.scrollHeight;
  chatInput.value = '';
});

chatInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') sendChatBtn.click();
});

});

// Função voltar ao topo
function voltarAoInicio() {
  window.scrollTo({ top:0, behavior:'smooth' });
}

function sendMessage() {
  const input = document.getElementById('chatInput');
  const msg = input.value.trim();
  if (!msg) return;

  const chatBox = document.getElementById('chatBox');

  // Mensagem do pai
  const messagePai = document.createElement('div');
  messagePai.classList.add('message', 'pai');
  messagePai.textContent = msg;
  chatBox.appendChild(messagePai);
  chatBox.scrollTop = chatBox.scrollHeight;

  input.value = '';

  // Mensagem automática da escola após 2 segundos
  setTimeout(() => {
    const messageEscola = document.createElement('div');
    messageEscola.classList.add('message', 'professor');
    messageEscola.textContent = "Bem-vindo(a) ao chat da nossa escola! Recebemos sua mensagem e logo retornaremos com informações e orientações sobre o acompanhamento do seu filho.";
    chatBox.appendChild(messageEscola);
    chatBox.scrollTop = chatBox.scrollHeight;
  }, 2000);
}

// Botão enviar
document.getElementById('sendChatBtn').addEventListener('click', sendMessage);

// Enviar ao apertar Enter
document.getElementById('chatInput').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') sendMessage();
});
