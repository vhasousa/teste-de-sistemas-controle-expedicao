
import { Expedicao } from '../models/Expedicao.js';
import { Produto } from '../models/Produto.js';

export async function cadastrarExpedicao(req, res) {
    const hoje = new Date().toLocaleDateString('sv-SE', {
        timeZone: 'America/Sao_Paulo'
    });

    const expedicao = {
        produtoId: req.body.produtoId,
        destinatario: req.body.destinatario,
        quantidade: req.body.quantidade,
        dataSolicitacao: hoje,
        observacao: req.body.observacao
    };

    if (!Number.isInteger(expedicao.produtoId) || expedicao.produtoId < 1) {
        return res.status(400).json({
            mensagem: 'Informe um ID de produto válido.'
        });
    }

    if (typeof expedicao.destinatario !== 'string' ||
        !expedicao.destinatario.trim() ||
        expedicao.destinatario.trim().length > 255) {
        return res.status(400).json({
            mensagem: 'Informe um destinatário com até 255 caracteres.'
        });
    }

    if (!Number.isInteger(expedicao.quantidade) || expedicao.quantidade < 1) {
        return res.status(400).json({
            mensagem: 'Informe uma quantidade inteira maior que zero.'
        });
    }

    if (expedicao.observacao != null &&
        (typeof expedicao.observacao !== 'string' ||
            expedicao.observacao.length > 255)) {
        return res.status(400).json({
            mensagem: 'A observação deve ter até 255 caracteres.'
        });
    }

    try {
        const produto = await Produto.findByPk(expedicao.produtoId);

        if (!produto) {
            return res.status(404).json({
                mensagem: 'Produto não encontrado.'
            });
        }

        expedicao.destinatario = expedicao.destinatario.trim();
        expedicao.observacao = expedicao.observacao ?? null;

        const expedicaoCadastrada = await Expedicao.create(expedicao);

        return res.status(201).json(expedicaoCadastrada);
    } catch (erro) {
        return res.status(500).json({
            mensagem: 'Erro ao cadastrar expedição.'
        });
    }
}

export async function listarExpedicoes(req, res) {
    try {
        const expedicoes = await Expedicao.findAll({
            include: {
                model: Produto,
                as: 'produto'
            },
            order: [['id', 'ASC']]
        });

        return res.status(200).json(expedicoes);
    } catch (erro) {
        return res.status(500).json({
            mensagem: 'Erro ao listar expedições.'
        });
    }
}

export async function buscarExpedicao(req, res) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({
            mensagem: 'ID de expedição inválido.'
        });
    }

    try {
        const expedicao = await Expedicao.findByPk(id, {
            include: {
                model: Produto,
                as: 'produto'
            }
        });

        if (!expedicao) {
            return res.status(404).json({
                mensagem: 'Expedição não encontrada.'
            });
        }

        return res.status(200).json(expedicao);
    } catch (erro) {
        return res.status(500).json({
            mensagem: 'Erro ao buscar expedição.'
        });
    }
}

export async function atualizarExpedicao(req, res) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({
            mensagem: 'ID de expedição inválido.'
        });
    }

    const expedicao = {
        produtoId: req.body.produtoId,
        destinatario: req.body.destinatario,
        quantidade: req.body.quantidade,
        observacao: req.body.observacao
    };

    if (!Number.isInteger(expedicao.produtoId) || expedicao.produtoId < 1) {
        return res.status(400).json({
            mensagem: 'Informe um ID de produto válido.'
        });
    }

    if (typeof expedicao.destinatario !== 'string' ||
        !expedicao.destinatario.trim() ||
        expedicao.destinatario.trim().length > 255) {
        return res.status(400).json({
            mensagem: 'Informe um destinatário com até 255 caracteres.'
        });
    }

    if (!Number.isInteger(expedicao.quantidade) || expedicao.quantidade < 1) {
        return res.status(400).json({
            mensagem: 'Informe uma quantidade inteira maior que zero.'
        });
    }

    if (expedicao.observacao != null &&
        (typeof expedicao.observacao !== 'string' ||
            expedicao.observacao.length > 255)) {
        return res.status(400).json({
            mensagem: 'A observação deve ter até 255 caracteres.'
        });
    }

    try {
        const expedicaoEncontrada = await Expedicao.findByPk(id);

        if (!expedicaoEncontrada) {
            return res.status(404).json({
                mensagem: 'Expedição não encontrada.'
            });
        }

        const produto = await Produto.findByPk(expedicao.produtoId);

        if (!produto) {
            return res.status(404).json({
                mensagem: 'Produto não encontrado.'
            });
        }

        expedicao.destinatario = expedicao.destinatario.trim();
        expedicao.observacao = expedicao.observacao ?? null;

        await expedicaoEncontrada.update(expedicao);

        return res.status(200).json(expedicaoEncontrada);
    } catch (erro) {
        return res.status(500).json({
            mensagem: 'Erro ao atualizar expedição.'
        });
    }
}

export async function excluirExpedicao(req, res) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({
            mensagem: 'ID de expedição inválido.'
        });
    }

    try {
        const registrosExcluidos = await Expedicao.destroy({
            where: {
                id: id
            }
        });

        if (registrosExcluidos === 0) {
            return res.status(404).json({
                mensagem: 'Expedição não encontrada.'
            });
        }

        return res.status(204).end();
    } catch (erro) {
        return res.status(500).json({
            mensagem: 'Erro ao excluir expedição.'
        });
    }
}

export async function atualizarStatusExpedicao(req, res) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({
            mensagem: 'ID de expedição inválido.'
        });
    }

    const status = req.body.status;
    const statusValidos = [
        'PENDENTE', 'EXPEDIDO', 'CANCELADO'
    ];

    if (!statusValidos.includes(status)) {
        return res.status(400).json({
            mensagem: 'Informe um status válido.'
        });
    }

    try {
        const expedicao = await Expedicao.findByPk(id);

        if (!expedicao) {
            return res.status(404).json({
                mensagem: 'Expedição não encontrada.'
            });
        }

        if (expedicao.status === 'CANCELADO') {
            return res.status(400).json({
                mensagem: 'Não é possível alterar uma expedição cancelada.'
            });
        }

        if (expedicao.status === status) {
            return res.status(400).json({
                mensagem: 'A expedição já possui esse status.'
            });
        }

        // REALIZAR EXPEDIÇÃO
        if (status === 'EXPEDIDO') {
            const produto = await Produto.findByPk(expedicao.produtoId);

            if (!produto) {
                return res.status(404).json({
                    mensagem: 'Produto não encontrado.'
                });
            }

            if (produto.estoque < expedicao.quantidade) {
                return res.status(400).json({
                    mensagem: 'Estoque insuficiente para realizar a expedição.'
                });
            }

            await produto.update({
                estoque: produto.estoque - expedicao.quantidade
            });

            await expedicao.update({
                status: 'EXPEDIDO',
                dataExpedicao: new Date().toLocaleDateString(
                    'sv-SE', { timeZone: 'America/Sao_Paulo' }
                )
            });
        }

        // CANCELAR EXPEDIÇÃO
        if (status === 'CANCELADO') {

            // Se já foi expedida, devolver a quantidade ao estoque
            if (expedicao.status === 'EXPEDIDO') {
                const produto = await Produto.findByPk(expedicao.produtoId);

                if (!produto) {
                    return res.status(404).json({
                        mensagem: 'Produto não encontrado.'
                    });
                }

                await produto.update({
                    estoque: produto.estoque + expedicao.quantidade
                });
            }

            await expedicao.update({
                status: 'CANCELADO',
                dataExpedicao: null
            });
        }

        return res.status(200).json(expedicao);

    } catch (erro) {
        return res.status(500).json({
            mensagem: 'Erro ao atualizar status.'
        });
    }
}