import dados from "../models/dados.js";
const { bruxos } = dados;

//listar todos
const getAllBruxos = (req, res) => {
  res.status(200).json({
    total: bruxos.length,
    bruxos: bruxos,
    message: "Lista de bruxos convocada com sucesso!",
  });
};

//por id
const getBruxosById = (req, res) => {
  let id = parseInt(req.params.id);

  const bruxo = bruxos.find((c) => c.id === id);

  if (bruxo) {
    res.status(200).json({
      success: true,
      bruxo: bruxo,
    });
  }

  res.status(404).json({
    success: false,
    message: "Nenhum bruxo foi encontrado no Beco Diagonal",
  });
};

//novo bruxo
const createBruxo = (req, res) => {
  const { nome, ano, varinha, mascote, patrono, especialidade } = req.body;

  if (!nome || !ano) {
    return res.status(400).json({
      success: false,
      message: "Feitiço mal executado! Verifique os ingredientes",
    });
  }

  const nomeExiste = bruxos.some(
    (b) => b.nome.toLowerCase() === nome.toLowerCase()
  );

  if (nomeExiste) {
    return res.status(409).json({
      status: 409,
      sucess: false,
      message: "Já existe um bruxo com esse nome!",
      error: "NAME_ALREADY_USER",
      suggestions: ["Check the wizard nome"],
    });
  }

  const novoBruxo = {
    id: bruxos.length + 1,
    nome: nome,
    varinha: varinha,
    mascote: mascote,
    patrono: patrono,
    especialidade: especialidade,
  };

  bruxos.push(novoBruxo);

  res.status(201).json({
    success: true,
    message: "Novo bruxo matriculado em Hogwarts!",
    bruxo: novoBruxo,
  });
};

//deletar
const deleteBruxos = (req, res) => {
  let id = parseInt(req.params.id);
  const bruxoParaRemover = bruxos.find((b) => b.id === id);

  if (!bruxoParaRemover) {
    return res.status(404).json({
      success: false,
      message: "Este bruxo nao existe",
    });
  }

  const bruxosFiltrados = bruxos.filter((bruxo) => bruxo.id !== id);
  bruxos.splice(0, bruxos.length, ...bruxosFiltrados);

  res.status(200).json({
    success: true,
    bruxoParaRemovera: bruxoParaRemover,
    message: "Bruxo expulso de Hogwarts com sucesso",
  });
};

//update
const updateBruxo = (req, res) => {
  const id = parseInt(req.params.id);

  const { nome, ano, varinha, mascote, patrono, especialidade } = req.body;

  if (isNaN(id)) {
    return res.status(400).json({
      success: false,
      message: "O id deve ser um número válido",
    });
  }

  const idParaEditar = parseInt(id);
  const bruxoExiste = bruxos.find((b) => b.id === idParaEditar);

  if (!bruxoExiste) {
    return res.status(404).json({
      success: false,
      message: "Não é possível reparar o que não existe!",
    });
  }

  const bruxosAtualizados = bruxos.map((bruxo) => {
    return bruxo.id === id
      ? {
          ...bruxo,
          ...(nome && { nome }),
          ...(ano && { ano }),
          ...(varinha && { varinha }),
          ...(mascote && { mascote }),
          ...(patrono && { patrono }),
          ...(especialidade && { especialidade }),
        }
      : bruxo;
  });

  bruxos.splice(0, bruxos.length, ...bruxosAtualizados);

  const bruxoNovo = bruxos.find((bruxo) => bruxo.id === id);

  res.status(200).json({
    success: true,
    message: "Bruxo expulso de Hogwarts com sucesso!",
    bruxo: bruxoNovo,
  });
};

export { getAllBruxos, getBruxosById, createBruxo, deleteBruxos, updateBruxo };
