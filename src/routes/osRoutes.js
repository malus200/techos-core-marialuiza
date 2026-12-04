function configurarRotas(router, controller) {
    router.get('/os', (req, res) => {
        res.json(controller.listarTodas());
    });

    router.post('/os', (req, res) => {
        const novaOrdem = controller.criar(req.body);
        res.status(201).json(novaOrdem);
    });
}

module.exports = configurarRotas;