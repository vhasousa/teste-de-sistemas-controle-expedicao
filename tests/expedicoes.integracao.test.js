import { expect, it, beforeAll, beforeEach, afterAll } from 'vitest';
import request from 'supertest';
import { app } from '../app.js';
import { sequelize } from '../database.js';
import { Produto } from '../models/Produto.js';
import { Expedicao } from '../models/Expedicao.js';

beforeAll(async () => {
    await sequelize.sync();
});

beforeEach(async () => {
    await Expedicao.destroy({ where: {} });
    await Produto.destroy({ where: {} });
});

afterAll(async () => {
    await Expedicao.destroy({ where: {} });
    await Produto.destroy({ where: {} });
    await sequelize.close();
});

// ========================================
// CADASTRO DE EXPEDIÇÃO
// ========================================

it('POST /expedicoes retorna 201 ao cadastrar uma expedição', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'ROL-001',
        estoque: 100,
        estoqueMinimo: 10
    });

    const expedicao = {
        produtoId: produto.id,
        destinatario: 'Empresa ABC',
        quantidade: 10,
        observacao: 'Entrega prioritária'
    };

    // Act
    const resposta = await request(app)
        .post('/expedicoes')
        .send(expedicao);

    const salva = await Expedicao.findByPk(resposta.body.id);

    // Assert
    expect(resposta.status).toBe(201);
    expect(salva).not.toBeNull();
    expect(salva.produtoId).toBe(expedicao.produtoId);
    expect(salva.destinatario).toBe(expedicao.destinatario);
    expect(salva.quantidade).toBe(expedicao.quantidade);
    expect(salva.observacao).toBe(expedicao.observacao);
    expect(salva.status).toBe('PENDENTE');
    expect(salva.dataSolicitacao).not.toBeNull();
    expect(salva.dataExpedicao).toBeNull();
});

// ========================================
// LISTAGEM DE EXPEDIÇÕES
// ========================================

it('GET /expedicoes retorna 200 com a lista de expedições', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'ROL-001',
        estoque: 100,
        estoqueMinimo: 10
    });

    const expedicao = await Expedicao.create({
        produtoId: produto.id,
        destinatario: 'Empresa ABC',
        quantidade: 10,
        dataSolicitacao: '2026-12-01'
    });

    // Act
    const resposta = await request(app)
        .get('/expedicoes');

    // Assert
    expect(resposta.status).toBe(200);
    expect(resposta.body.length).toBe(1);
    expect(resposta.body[0].id).toBe(expedicao.id);
    expect(resposta.body[0].destinatario).toBe(expedicao.destinatario);
    expect(resposta.body[0].quantidade).toBe(expedicao.quantidade);
    expect(resposta.body[0].produto.id).toBe(produto.id);
    expect(resposta.body[0].produto.nome).toBe(produto.nome);
});

// ========================================
// BUSCA DE EXPEDIÇÃO POR ID
// ========================================

it('GET /expedicoes/:id retorna 200 quando a expedição existe', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'ROL-001',
        estoque: 100,
        estoqueMinimo: 10
    });

    const expedicao = await Expedicao.create({
        produtoId: produto.id,
        destinatario: 'Empresa ABC',
        quantidade: 10,
        dataSolicitacao: '2026-12-01',
        observacao: 'Entrega prioritária'
    });

    // Act
    const resposta = await request(app)
        .get('/expedicoes/' + expedicao.id);

    // Assert
    expect(resposta.status).toBe(200);
    expect(resposta.body.id).toBe(expedicao.id);
    expect(resposta.body.produtoId).toBe(expedicao.produtoId);
    expect(resposta.body.destinatario).toBe(expedicao.destinatario);
    expect(resposta.body.quantidade).toBe(expedicao.quantidade);
    expect(resposta.body.observacao).toBe(expedicao.observacao);
    expect(resposta.body.status).toBe('PENDENTE');
    expect(resposta.body.produto.nome).toBe(produto.nome);
});

// ========================================
// ATUALIZAÇÃO DE EXPEDIÇÃO
// ========================================

it('PUT /expedicoes/:id retorna 200 ao atualizar uma expedição', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'ROL-001',
        estoque: 100,
        estoqueMinimo: 10
    });

    const expedicao = await Expedicao.create({
        produtoId: produto.id,
        destinatario: 'Empresa ABC',
        quantidade: 10,
        dataSolicitacao: '2026-12-01',
        observacao: 'Observação original'
    });

    const novosDados = {
        produtoId: produto.id,
        destinatario: 'Empresa XYZ',
        quantidade: 20,
        observacao: 'Nova observação'
    };

    // Act
    const resposta = await request(app)
        .put('/expedicoes/' + expedicao.id)
        .send(novosDados);

    const consulta = await request(app)
        .get('/expedicoes/' + expedicao.id);

    // Assert
    expect(resposta.status).toBe(200);
    expect(consulta.status).toBe(200);
    expect(consulta.body.produtoId).toBe(novosDados.produtoId);
    expect(consulta.body.destinatario).toBe(novosDados.destinatario);
    expect(consulta.body.quantidade).toBe(novosDados.quantidade);
    expect(consulta.body.observacao).toBe(novosDados.observacao);
    expect(consulta.body.dataSolicitacao).toBe(expedicao.dataSolicitacao);
    expect(consulta.body.status).toBe(expedicao.status);
    expect(consulta.body.dataExpedicao).toBeNull();
});

// ========================================
// EXCLUSÃO DE EXPEDIÇÃO
// ========================================

it('DELETE /expedicoes/:id retorna 204 quando a expedição é excluída', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'ROL-001',
        estoque: 100,
        estoqueMinimo: 10
    });

    const expedicao = await Expedicao.create({
        produtoId: produto.id,
        destinatario: 'Empresa ABC',
        quantidade: 10,
        dataSolicitacao: '2026-12-01'
    });

    // Act
    const resposta = await request(app)
        .delete('/expedicoes/' + expedicao.id);

    const consulta = await request(app)
        .get('/expedicoes/' + expedicao.id);

    // Assert
    expect(resposta.status).toBe(204);
    expect(resposta.text).toBe('');
    expect(consulta.status).toBe(404);
    expect(consulta.body.mensagem).toBe(
        'Expedição não encontrada.'
    );
});


// ========================================
// ATUALIZAÇÃO DE STATUS DA EXPEDIÇÃO
// ========================================

it('PATCH /expedicoes/:id/status retorna 200 ao expedir com estoque disponível', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'ROL-001',
        estoque: 100,
        estoqueMinimo: 10
    });

    const expedicao = await Expedicao.create({
        produtoId: produto.id,
        destinatario: 'Empresa ABC',
        quantidade: 10,
        dataSolicitacao: '2026-12-01'
    });

    // Act
    const resposta = await request(app)
        .patch('/expedicoes/' + expedicao.id + '/status')
        .send({ status: 'EXPEDIDO' });

    const expedicaoAtualizada = await Expedicao.findByPk(expedicao.id);
    const produtoAtualizado = await Produto.findByPk(produto.id);

    // Assert
    expect(resposta.status).toBe(200);
    expect(expedicaoAtualizada.status).toBe('EXPEDIDO');
    expect(expedicaoAtualizada.dataExpedicao).not.toBeNull();
    expect(produtoAtualizado.estoque).toBe(90);
});

it('PATCH /expedicoes/:id/status retorna 400 quando não há estoque suficiente', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'ROL-001',
        estoque: 5,
        estoqueMinimo: 2
    });

    const expedicao = await Expedicao.create({
        produtoId: produto.id,
        destinatario: 'Empresa ABC',
        quantidade: 10,
        dataSolicitacao: '2026-12-01'
    });

    // Act
    const resposta = await request(app)
        .patch('/expedicoes/' + expedicao.id + '/status')
        .send({ status: 'EXPEDIDO' });

    const expedicaoAtualizada = await Expedicao.findByPk(expedicao.id);
    const produtoAtualizado = await Produto.findByPk(produto.id);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Estoque insuficiente para realizar a expedição.'
    );
    expect(expedicaoAtualizada.status).toBe('PENDENTE');
    expect(expedicaoAtualizada.dataExpedicao).toBeNull();
    expect(produtoAtualizado.estoque).toBe(5);
});

it('PATCH /expedicoes/:id/status retorna 200 ao cancelar uma expedição pendente', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'ROL-001',
        estoque: 100,
        estoqueMinimo: 10
    });

    const expedicao = await Expedicao.create({
        produtoId: produto.id,
        destinatario: 'Empresa ABC',
        quantidade: 10,
        dataSolicitacao: '2026-12-01'
    });

    // Act
    const resposta = await request(app)
        .patch('/expedicoes/' + expedicao.id + '/status')
        .send({ status: 'CANCELADO' });

    const expedicaoAtualizada = await Expedicao.findByPk(expedicao.id);
    const produtoAtualizado = await Produto.findByPk(produto.id);

    // Assert
    expect(resposta.status).toBe(200);
    expect(expedicaoAtualizada.status).toBe('CANCELADO');
    expect(expedicaoAtualizada.dataExpedicao).toBeNull();
    expect(produtoAtualizado.estoque).toBe(100);
});

it('PATCH /expedicoes/:id/status retorna 400 ao tentar alterar uma expedição cancelada para pendente', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'ROL-001',
        estoque: 100,
        estoqueMinimo: 10
    });

    const expedicao = await Expedicao.create({
        produtoId: produto.id,
        destinatario: 'Empresa ABC',
        quantidade: 10,
        dataSolicitacao: '2026-12-01',
        status: 'CANCELADO'
    });

    // Act
    const resposta = await request(app)
        .patch('/expedicoes/' + expedicao.id + '/status')
        .send({ status: 'PENDENTE' });

    const expedicaoAtualizada = await Expedicao.findByPk(expedicao.id);
    const produtoAtualizado = await Produto.findByPk(produto.id);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Não é possível alterar uma expedição cancelada.'
    );
    expect(expedicaoAtualizada.status).toBe('CANCELADO');
    expect(produtoAtualizado.estoque).toBe(100);
});

it('PATCH /expedicoes/:id/status retorna 400 ao tentar alterar uma expedição cancelada para expedido', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'ROL-001',
        estoque: 100,
        estoqueMinimo: 10
    });

    const expedicao = await Expedicao.create({
        produtoId: produto.id,
        destinatario: 'Empresa ABC',
        quantidade: 10,
        dataSolicitacao: '2026-12-01',
        status: 'CANCELADO'
    });

    // Act
    const resposta = await request(app)
        .patch('/expedicoes/' + expedicao.id + '/status')
        .send({ status: 'EXPEDIDO' });

    const expedicaoAtualizada = await Expedicao.findByPk(expedicao.id);
    const produtoAtualizado = await Produto.findByPk(produto.id);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Não é possível alterar uma expedição cancelada.'
    );
    expect(expedicaoAtualizada.status).toBe('CANCELADO');
    expect(produtoAtualizado.estoque).toBe(100);
});

it('PATCH /expedicoes/:id/status retorna 200 ao cancelar uma expedição expedida e devolver o estoque', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'ROL-001',
        estoque: 90,
        estoqueMinimo: 10
    });

    const expedicao = await Expedicao.create({
        produtoId: produto.id,
        destinatario: 'Empresa ABC',
        quantidade: 10,
        dataSolicitacao: '2026-12-01',
        dataExpedicao: '2026-12-02',
        status: 'EXPEDIDO'
    });

    // Act
    const resposta = await request(app)
        .patch('/expedicoes/' + expedicao.id + '/status')
        .send({ status: 'CANCELADO' });

    const expedicaoAtualizada = await Expedicao.findByPk(expedicao.id);
    const produtoAtualizado = await Produto.findByPk(produto.id);

    // Assert
    expect(resposta.status).toBe(200);
    expect(expedicaoAtualizada.status).toBe('CANCELADO');
    expect(expedicaoAtualizada.dataExpedicao).toBeNull();
    expect(produtoAtualizado.estoque).toBe(100);
});

it('PATCH /expedicoes/:id/status retorna 400 ao informar o mesmo status atual', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'ROL-001',
        estoque: 100,
        estoqueMinimo: 10
    });

    const expedicao = await Expedicao.create({
        produtoId: produto.id,
        destinatario: 'Empresa ABC',
        quantidade: 10,
        dataSolicitacao: '2026-12-01'
    });

    // Act
    const resposta = await request(app)
        .patch('/expedicoes/' + expedicao.id + '/status')
        .send({ status: 'PENDENTE' });

    const expedicaoAtualizada = await Expedicao.findByPk(expedicao.id);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'A expedição já possui esse status.'
    );
    expect(expedicaoAtualizada.status).toBe('PENDENTE');
});

it('PATCH /expedicoes/:id/status retorna 400 ao informar um status inválido', async function () {
    // Arrange
    const produto = await Produto.create({
        nome: 'Rolamento',
        codigo: 'ROL-001',
        estoque: 100,
        estoqueMinimo: 10
    });

    const expedicao = await Expedicao.create({
        produtoId: produto.id,
        destinatario: 'Empresa ABC',
        quantidade: 10,
        dataSolicitacao: '2026-12-01'
    });

    // Act
    const resposta = await request(app)
        .patch('/expedicoes/' + expedicao.id + '/status')
        .send({ status: 'EM_TRANSPORTE' });

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Informe um status válido.'
    );
});

it('PATCH /expedicoes/:id/status retorna 404 quando a expedição não existe', async function () {
    // Arrange
    const id = 9999;

    // Act
    const resposta = await request(app)
        .patch('/expedicoes/' + id + '/status')
        .send({ status: 'EXPEDIDO' });

    // Assert
    expect(resposta.status).toBe(404);
    expect(resposta.body.mensagem).toBe(
        'Expedição não encontrada.'
    );
});
