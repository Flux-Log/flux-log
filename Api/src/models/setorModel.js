var database = require("../database/config");

function listarPorEmpresa(empresaId) {
  var instrucaoSql = `
    SELECT
      s.id,
      s.nome,
      s.tempo_atencao_segundos,
      s.tempo_prolongado_segundos,
      o.id AS ocorrenciaId,
      COALESCE(o.duracao_segundos, 0) AS duracao_segundos,
      o.data_hora_inicio,
      o.data_hora_fim
    FROM setor s
    LEFT JOIN sensor sen
        ON sen.fk_setor = s.id
    LEFT JOIN ocorrencia o
        ON o.fk_sensor = sen.id
    WHERE s.fk_empresa = ${empresaId}
    ORDER BY s.id ASC, o.id DESC;
  `;

  console.log("Executando a instrução SQL: \n" + instrucaoSql);

  return database.executar(instrucaoSql).then(function (setores) {
    return setores.map(function (setor) {
      var duracaoSegundos = Number(setor.duracao_segundos);

      return {
        id: setor.id,
        nome: setor.nome,
        tempo_atencao_segundos: Number(setor.tempo_atencao_segundos),
        tempo_prolongado_segundos: Number(setor.tempo_prolongado_segundos),
        duracao_segundos: duracaoSegundos,
        status_setor: obterStatusSetor(duracaoSegundos, Number(setor.tempo_atencao_segundos), Number(setor.tempo_prolongado_segundos))
      };
    });
  });
}

function listarPorEmpresaDashboard(idEmpresa) { // Setores do mercado específico -> FILTRO
    console.log("ACESSEI O SETOR MODEL \n function listarPorEmpresa():", idEmpresa);

    var instrucaoSql = `
        SELECT id, nome
        FROM setor
        WHERE fk_empresa = 1
          AND ativo = 1
        ORDER BY nome;
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function obterStatusSetor(duracaoSegundos, tempoAtencaoSegundos, tempoProlongadoSegundos) {
  if (duracaoSegundos > tempoProlongadoSegundos) {
    return 'Prolongado';
  }

  if (duracaoSegundos > tempoAtencaoSegundos) {
    return 'Atenção';
  }

  return 'Normal';
}

function cadastrar(nome, tempoAtencaoSegundos, tempoProlongadoSegundos, fkEmpresa) {
  var instrucaoSql = `
    INSERT INTO setor (nome, tempo_atencao_segundos, tempo_prolongado_segundos, fk_empresa)
    VALUES ('${nome}', ${tempoAtencaoSegundos}, ${tempoProlongadoSegundos}, ${fkEmpresa})
  `;

  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

function editar(idSetor, tempoAtencaoSegundos, tempoProlongadoSegundos) {
  var instrucaoSql = `
    UPDATE setor
    SET tempo_atencao_segundos = ${tempoAtencaoSegundos},
        tempo_prolongado_segundos = ${tempoProlongadoSegundos}
    WHERE id = ${idSetor}
  `;

  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

module.exports = {
  listarPorEmpresa,
  cadastrar,
  editar,
  listarPorEmpresaDashboard
};
