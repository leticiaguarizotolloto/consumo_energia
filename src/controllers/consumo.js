const db = require('../db');

const listar = (req, res) => {
    db.query('SELECT * FROM consumo', (error, rows) => {
        if (error) {
            return res.status(500).json({ erro: error.message });
        }
        res.json(rows);
    });
};

const cadastrar = (req, res) => {
    const { usuarioId, local, equipamento, consumoKwh, mesReferencia, status } = req.body;
    db.query(
        'INSERT INTO usuario (usuarioId, local, equipamento, consumoKwh, mesReferencia, status) VALUES (?, ?, ?, ?, ?, ?)',
        [usuarioId, local, equipamento, consumoKwh, mesReferencia, status],
        (error, result) => {
            if (error) {
                return res.status(400).json({ erro: error.message });
            }
            res.status(201).json({ id: result.insertId, mensagem: 'Cadastrado com sucesso!' });
        }
    );
};
const atualizar = (req, res) => {
    const { id } = req.params;
    const { usuarioId, local, equipamento, consumoKwh, mesReferencia, status } = req.body;

    db.query(
        'UPDATE consumo SET usuarioId = ?, local = ?, equipamento = ?, consumoKwh = ?, mesReferencia = ?, status = ?, id',
               [usuarioId, local, equipamento, consumoKwh, mesReferencia, status, id],
        (error, result) => {
            if (error) {
                return res.status(400).json({ erro: error.message });
            }
            if (result.affectedRows === 0) {
                return res.status(404).json({ erro: 'Consumo não encontrado' });
            }
            res.json({ mensagem: 'Atualizado com sucesso!' });
        }
    );
    }

    const excluir = (req, res) => {
  const { id } = req.params;

  db.query('DELETE FROM consumo WHERE id = ?', [id], (error, result) => {
    if (error) {
      return res.status(500).json({ erro: error.message });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ erro: 'Consumo não encontrado' });
    }
    res.json({ mensagem: 'Excluído com sucesso!' });
  });
};


module.exports = { listar, cadastrar, atualizar, excluir };