var database = require("../database/config");

function montarFiltroSetor(idSetor) {
  if (idSetor == null) {
    return "";
  }

  return ` AND s.id = ${Number(idSetor)} `;
}

function buscarSemanal(idEmpresa, idSetor) {
  var filtroSetor = montarFiltroSetor(idSetor);

  var instrucaoSql = `
    SELECT
      s.id AS idSetor,
      s.nome AS setor,
      DATE_FORMAT(dias.dataReferencia, '%Y-%m-%d') AS dataReferencia,
      dias.diaSemana,
      COUNT(o.id) AS total,
      COALESCE(SUM(CASE
        WHEN o.id IS NOT NULL
         AND o.duracao_segundos > s.tempo_prolongado_segundos
        THEN 1 ELSE 0 END), 0) AS totalProlongado,
      COALESCE(SUM(CASE
        WHEN o.id IS NOT NULL
         AND o.duracao_segundos >= s.tempo_atencao_segundos
         AND o.duracao_segundos <= s.tempo_prolongado_segundos
        THEN 1 ELSE 0 END), 0) AS totalAtencao,
      COALESCE(SUM(CASE
        WHEN o.id IS NOT NULL
         AND o.duracao_segundos < s.tempo_atencao_segundos
        THEN 1 ELSE 0 END), 0) AS totalNormal
    FROM setor s
    CROSS JOIN (
      SELECT
        DATE_ADD(DATE_SUB(CURDATE(), INTERVAL WEEKDAY(CURDATE()) DAY), INTERVAL 0 DAY) AS dataReferencia,
        0 AS diaSemana
      UNION ALL
      SELECT
        DATE_ADD(DATE_SUB(CURDATE(), INTERVAL WEEKDAY(CURDATE()) DAY), INTERVAL 1 DAY) AS dataReferencia,
        1 AS diaSemana
      UNION ALL
      SELECT
        DATE_ADD(DATE_SUB(CURDATE(), INTERVAL WEEKDAY(CURDATE()) DAY), INTERVAL 2 DAY) AS dataReferencia,
        2 AS diaSemana
      UNION ALL
      SELECT
        DATE_ADD(DATE_SUB(CURDATE(), INTERVAL WEEKDAY(CURDATE()) DAY), INTERVAL 3 DAY) AS dataReferencia,
        3 AS diaSemana
      UNION ALL
      SELECT
        DATE_ADD(DATE_SUB(CURDATE(), INTERVAL WEEKDAY(CURDATE()) DAY), INTERVAL 4 DAY) AS dataReferencia,
        4 AS diaSemana
      UNION ALL
      SELECT
        DATE_ADD(DATE_SUB(CURDATE(), INTERVAL WEEKDAY(CURDATE()) DAY), INTERVAL 5 DAY) AS dataReferencia,
        5 AS diaSemana
      UNION ALL
      SELECT
        DATE_ADD(DATE_SUB(CURDATE(), INTERVAL WEEKDAY(CURDATE()) DAY), INTERVAL 6 DAY) AS dataReferencia,
        6 AS diaSemana
    ) dias
    LEFT JOIN sensor se ON se.fk_setor = s.id
    LEFT JOIN ocorrencia o
      ON o.fk_sensor = se.id
     AND DATE(o.data_hora_inicio) = dias.dataReferencia
     AND YEARWEEK(o.data_hora_inicio, 1) = YEARWEEK(CURDATE(), 1)
    WHERE s.fk_empresa = ${Number(idEmpresa)}
      ${filtroSetor}
    GROUP BY s.id, s.nome, dias.dataReferencia, dias.diaSemana
    ORDER BY dias.dataReferencia, s.nome;
  `;

  console.log("Executando a instrucao SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

function buscarMaiorAumento(idEmpresa, idSetor) {
  var filtroSetor = montarFiltroSetor(idSetor);

  var instrucaoSql = `
    SELECT
      s.id AS idSetor,
      s.nome AS setor,
      COALESCE(SUM(CASE WHEN YEARWEEK(o.data_hora_inicio, 1) = YEARWEEK(CURDATE(), 1) THEN 1 ELSE 0 END), 0) AS semanaAtual,
      COALESCE(SUM(CASE WHEN YEARWEEK(o.data_hora_inicio, 1) = YEARWEEK(CURDATE(), 1) - 1 THEN 1 ELSE 0 END), 0) AS semanaAnterior,
      COALESCE(SUM(CASE WHEN YEARWEEK(o.data_hora_inicio, 1) = YEARWEEK(CURDATE(), 1) THEN 1 ELSE 0 END), 0)
      - COALESCE(SUM(CASE WHEN YEARWEEK(o.data_hora_inicio, 1) = YEARWEEK(CURDATE(), 1) - 1 THEN 1 ELSE 0 END), 0) AS aumento
    FROM setor s
    LEFT JOIN sensor se ON se.fk_setor = s.id
    LEFT JOIN ocorrencia o ON o.fk_sensor = se.id
    WHERE s.fk_empresa = ${Number(idEmpresa)}
      ${filtroSetor}
    GROUP BY s.id, s.nome
    ORDER BY aumento DESC, s.nome ASC
    LIMIT 1;
  `;

  console.log("Executando a instrucao SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

function buscarMenosOcorrencias(idEmpresa, idSetor) {
  var filtroSetor = montarFiltroSetor(idSetor);

  var instrucaoSql = `
    SELECT
      s.id AS idSetor,
      s.nome AS setor,
      COALESCE(SUM(CASE WHEN YEARWEEK(o.data_hora_inicio, 1) = YEARWEEK(CURDATE(), 1) THEN 1 ELSE 0 END), 0) AS semanaAtual,
      COALESCE(SUM(CASE WHEN YEARWEEK(o.data_hora_inicio, 1) = YEARWEEK(CURDATE(), 1) - 1 THEN 1 ELSE 0 END), 0) AS semanaAnterior,
      COALESCE(SUM(CASE WHEN YEARWEEK(o.data_hora_inicio, 1) = YEARWEEK(CURDATE(), 1) THEN 1 ELSE 0 END), 0)
      - COALESCE(SUM(CASE WHEN YEARWEEK(o.data_hora_inicio, 1) = YEARWEEK(CURDATE(), 1) - 1 THEN 1 ELSE 0 END), 0) AS aumento
    FROM setor s
    LEFT JOIN sensor se ON se.fk_setor = s.id
    LEFT JOIN ocorrencia o ON o.fk_sensor = se.id
    WHERE s.fk_empresa = ${Number(idEmpresa)}
      ${filtroSetor}
    GROUP BY s.id, s.nome
    ORDER BY aumento ASC, s.nome ASC
    LIMIT 1;
  `;

  console.log("Executando a instrucao SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

function listarSetores(idEmpresa) {
  var instrucaoSql = `
    SELECT id, nome
    FROM setor
    WHERE fk_empresa = ${Number(idEmpresa)}
    ORDER BY nome ASC;
  `;

  console.log("Executando a instrucao SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

function buscarVariacaoGeral(idEmpresa, idSetor) {
  var filtroSetor = montarFiltroSetor(idSetor);

  var instrucaoSql = `
    SELECT
      COALESCE(SUM(CASE WHEN YEARWEEK(o.data_hora_inicio, 1) = YEARWEEK(CURDATE(), 1) THEN 1 ELSE 0 END), 0) AS semanaAtual,
      COALESCE(SUM(CASE WHEN YEARWEEK(o.data_hora_inicio, 1) = YEARWEEK(CURDATE(), 1) - 1 THEN 1 ELSE 0 END), 0) AS semanaAnterior
    FROM setor s
    LEFT JOIN sensor se ON se.fk_setor = s.id
    LEFT JOIN ocorrencia o ON o.fk_sensor = se.id
    WHERE s.fk_empresa = ${Number(idEmpresa)}
      ${filtroSetor};
  `;

  console.log("Executando a instrucao SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

function buscarTempoComprometido(idEmpresa) {
  var instrucaoSql = `
    SELECT
      COALESCE(SUM(CASE
        WHEN YEARWEEK(o.data_hora_inicio, 1) = YEARWEEK(CURDATE(), 1)
        THEN o.duracao_segundos ELSE 0 END), 0) AS tempoAtual,
      COALESCE(SUM(CASE
        WHEN YEARWEEK(o.data_hora_inicio, 1) = YEARWEEK(CURDATE(), 1) - 1
        THEN o.duracao_segundos ELSE 0 END), 0) AS tempoAnterior
    FROM setor s
    LEFT JOIN sensor se ON se.fk_setor = s.id
    LEFT JOIN ocorrencia o
      ON o.fk_sensor = se.id
     AND YEARWEEK(o.data_hora_inicio, 1) >= YEARWEEK(CURDATE(), 1) - 1
     AND YEARWEEK(o.data_hora_inicio, 1) <= YEARWEEK(CURDATE(), 1)
    WHERE s.fk_empresa = ${Number(idEmpresa)};
  `;

  console.log("Executando a instrucao SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

function buscarSetorCritico(idEmpresa) {
  var instrucaoSql = `
    SELECT
      s.id AS idSetor,
      s.nome AS setor,
      COUNT(o.id) AS total
    FROM setor s
    LEFT JOIN sensor se ON se.fk_setor = s.id
    LEFT JOIN ocorrencia o
      ON o.fk_sensor = se.id
     AND YEARWEEK(o.data_hora_inicio, 1) = YEARWEEK(CURDATE(), 1)
     AND o.duracao_segundos > s.tempo_prolongado_segundos
    WHERE s.fk_empresa = ${Number(idEmpresa)}
    GROUP BY s.id, s.nome
    ORDER BY total DESC, s.nome ASC
    LIMIT 1;
  `;

  console.log("Executando a instrucao SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

function buscarHorarioPico(idEmpresa) {
  var instrucaoSql = `
    SELECT
      HOUR(o.data_hora_inicio) AS hora,
      COUNT(o.id) AS total
    FROM setor s
    INNER JOIN sensor se ON se.fk_setor = s.id
    INNER JOIN ocorrencia o ON o.fk_sensor = se.id
    WHERE s.fk_empresa = ${Number(idEmpresa)}
      AND YEARWEEK(o.data_hora_inicio, 1) = YEARWEEK(CURDATE(), 1)
      AND o.duracao_segundos > s.tempo_prolongado_segundos
    GROUP BY HOUR(o.data_hora_inicio)
    ORDER BY total DESC, hora ASC
    LIMIT 1;
  `;

  console.log("Executando a instrucao SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

function buscarPorHora(idEmpresa) {
  var instrucaoSql = `
    SELECT
      s.id AS idSetor,
      s.nome AS setor,
      h.hora,
      COUNT(o.id) AS total
    FROM setor s
    CROSS JOIN (
      SELECT 0 AS hora UNION ALL SELECT 1 UNION ALL SELECT 2 UNION ALL SELECT 3
      UNION ALL SELECT 4 UNION ALL SELECT 5 UNION ALL SELECT 6 UNION ALL SELECT 7
      UNION ALL SELECT 8 UNION ALL SELECT 9 UNION ALL SELECT 10 UNION ALL SELECT 11
      UNION ALL SELECT 12 UNION ALL SELECT 13 UNION ALL SELECT 14 UNION ALL SELECT 15
      UNION ALL SELECT 16 UNION ALL SELECT 17 UNION ALL SELECT 18 UNION ALL SELECT 19
      UNION ALL SELECT 20 UNION ALL SELECT 21 UNION ALL SELECT 22 UNION ALL SELECT 23
    ) h
    LEFT JOIN sensor se ON se.fk_setor = s.id
    LEFT JOIN ocorrencia o
      ON o.fk_sensor = se.id
     AND YEARWEEK(o.data_hora_inicio, 1) = YEARWEEK(CURDATE(), 1)
     AND HOUR(o.data_hora_inicio) = h.hora
     AND o.duracao_segundos > s.tempo_prolongado_segundos
    WHERE s.fk_empresa = ${Number(idEmpresa)}
    GROUP BY s.id, s.nome, h.hora
    ORDER BY s.nome ASC, h.hora ASC;
  `;

  console.log("Executando a instrucao SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

function buscarComparativoSemanas(idEmpresa) {
  var instrucaoSql = `
    SELECT
      s.id AS idSetor,
      s.nome AS setor,
      COALESCE(SUM(CASE
        WHEN YEARWEEK(o.data_hora_inicio, 1) = YEARWEEK(CURDATE(), 1)
        THEN 1 ELSE 0 END), 0) AS semanaAtual,
      COALESCE(SUM(CASE
        WHEN YEARWEEK(o.data_hora_inicio, 1) = YEARWEEK(CURDATE(), 1) - 1
        THEN 1 ELSE 0 END), 0) AS semanaAnterior
    FROM setor s
    LEFT JOIN sensor se ON se.fk_setor = s.id
    LEFT JOIN ocorrencia o ON o.fk_sensor = se.id
    WHERE s.fk_empresa = ${Number(idEmpresa)}
    GROUP BY s.id, s.nome
    ORDER BY s.nome ASC;
  `;

  console.log("Executando a instrucao SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

module.exports = {
  buscarSemanal,
  buscarMaiorAumento,
  buscarMenosOcorrencias,
  listarSetores,
  buscarVariacaoGeral,
  buscarTempoComprometido,
  buscarSetorCritico,
  buscarHorarioPico,
  buscarPorHora,
  buscarComparativoSemanas
};