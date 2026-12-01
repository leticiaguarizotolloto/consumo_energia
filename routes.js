const expresss = require('express')
const Usuario = require('./controllers/usuario')
const consumo = require('./controllers/consumo')
const router = expresss.Router()

const RotaInicial = (req, res) => {
    res.json("Back-end respondendo")
}

router.get('/', RotaInicial)
router.post('/usuarios', Usuario.cadastrar)
router.get('/usuarios', Usuario.listar)
router.put('/usuarios/:id', Usuario.atualizar)
router.delete('/usuarios/:id', Usuario.excluir )

router.get('/consumo', consumo.listar)
router.post('/consumo', consumo.cadastrar)
router.put('/consumo/:id', consumo.atualizar)
router.delete('/consumo/:id', consumo.excluir)

module.exports = router