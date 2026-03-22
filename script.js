const alunos = [
  {
    nome: "Jeff",
    idade: 16,
    curso: "ADS",
    nota: 6,
  },
  {
    nome: "Cleiton",
    idade: 15,
    curso: "QUI",
    nota: 8,
  },
  {
    nome: "Vinicius",
    idade: 16,
    curso: "ENG",
    nota: 7,
  },
];

alunos.forEach(function (aluno) {
  let status;
  if (aluno.nota >= 7) {
    status = "Aprovado";
  } else {
    status = "Reprovado";
  }

  let mensagem =
    "Nome: " +
    aluno.nome +
    "\nCurso: " +
    aluno.curso +
    "\nNota: " +
    aluno.nota +
    "\nStatus: " +
    status;

  console.log(mensagem);
});
