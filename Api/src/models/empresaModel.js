var database = require("../database/config");

function buscarPorId(id) {
  var instrucaoSql = `SELECT * FROM empresa WHERE id = '${id}'`;

  return database.executar(instrucaoSql);
}

function listar(id) {
  var instrucaoSql = `SELECT id, nome_fantasia, cnpj, razao_social, fk_filial FROM empresa WHERE fk_filial = '${id}' `;

  return database.executar(instrucaoSql);
}

function buscarPorCnpj(cnpj) {
  var instrucaoSql = `SELECT * FROM empresa WHERE cnpj = '${cnpj}'`;

  return database.executar(instrucaoSql);
}

function cadastrar(razaoSocial, cnpj, nomeFantasia) {
  var instrucaoSql = `INSERT INTO empresa (nome_fantasia, cnpj, razao_social) VALUES ('${nomeFantasia}', '${cnpj}', '${razaoSocial}')`;
 
  return database.executar(instrucaoSql);
}

function cadastrarMercado(nomeFantasia, razaoSocial, cnpj, matriz) {
  var instrucaoSql = `INSERT INTO empresa (nome_fantasia, cnpj, razao_social, fk_filial) VALUES ('${nomeFantasia}', '${cnpj}', '${razaoSocial}', '${matriz}')`;

  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

function listarOperacoes(id) {
  var instrucaoEmpresas = `
    SELECT
      e.id,
      e.nome_fantasia,
      e.cnpj,
      e.razao_social,
      COALESCE((
        SELECT CONCAT(en.logradouro, ', ', en.cep)
        FROM endereco en
        WHERE en.fk_empresa = e.id
        ORDER BY en.id DESC
        LIMIT 1
      ), '-') AS endereco
    FROM empresa e
    WHERE e.fk_filial = ${id}
    ORDER BY e.id ASC
  `;

  var instrucaoSetores = `
    SELECT fk_empresa, COUNT(*) AS total_setores
    FROM setor
    GROUP BY fk_empresa
  `;

  var instrucaoProlongados = `
    SELECT s.fk_empresa, COUNT(DISTINCT s.id) AS setores_prolongados
    FROM setor s
    INNER JOIN sensor sen ON sen.fk_setor = s.id
    INNER JOIN (
      SELECT o1.fk_sensor, o1.duracao_segundos
      FROM ocorrencia o1
      INNER JOIN (
        SELECT fk_sensor, MAX(data_hora_fim) AS data_hora_fim
        FROM ocorrencia
        GROUP BY fk_sensor
      ) ult ON ult.fk_sensor = o1.fk_sensor AND ult.data_hora_fim = o1.data_hora_fim
    ) ult_ocorrencia ON ult_ocorrencia.fk_sensor = sen.id
    WHERE ult_ocorrencia.duracao_segundos > COALESCE(s.tempo_prolongado_segundos, 300)
    GROUP BY s.fk_empresa
  `;

  var instrucaoFuncionarios = `
    SELECT fk_empresa, COUNT(*) AS possui_funcionario
    FROM usuario
    WHERE tipo_usuario = 'comum'
    GROUP BY fk_empresa
  `;

  console.log("Executando a instrução SQL de operações em partes menores");

  return Promise.all([
    database.executar(instrucaoEmpresas),
    database.executar(instrucaoSetores),
    database.executar(instrucaoProlongados),
    database.executar(instrucaoFuncionarios)
  ]).then(function (resultado) {
    var empresas = resultado[0];
    var totalSetores = resultado[1];
    var setoresProlongados = resultado[2];
    var funcionarios = resultado[3];

    return empresas.map(function (empresa) {
      var setor = totalSetores.find(function (item) {
        return Number(item.fk_empresa) === Number(empresa.id);
      });

      var prolongado = setoresProlongados.find(function (item) {
        return Number(item.fk_empresa) === Number(empresa.id);
      });

      var funcionario = funcionarios.find(function (item) {
        return Number(item.fk_empresa) === Number(empresa.id);
      });

      var setoresProlongadosEmpresa = prolongado ? Number(prolongado.setores_prolongados) : 0;

      return {
        id: empresa.id,
        nome_fantasia: empresa.nome_fantasia,
        cnpj: empresa.cnpj,
        razao_social: empresa.razao_social,
        endereco: empresa.endereco,
        total_setores: setor ? Number(setor.total_setores) : 0,
        setores_prolongados: setoresProlongadosEmpresa,
        status_mercado: setoresProlongadosEmpresa >= 2 ? 'Congestionado' : setoresProlongadosEmpresa > 0 ? 'Atenção' : 'Normal',
        possui_funcionario: funcionario && Number(funcionario.possui_funcionario) > 0 ? 'Sim' : 'Não'
      };
    });
  });
}

module.exports = { buscarPorCnpj, buscarPorId, cadastrar, listar, listarOperacoes, cadastrarMercado };
