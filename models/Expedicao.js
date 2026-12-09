import { DataTypes } from 'sequelize';
import { sequelize } from '../database.js';
import { Produto } from './Produto.js';

export const Expedicao = sequelize.define('Expedicao', {
    produtoId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    destinatario: {
        type: DataTypes.STRING,
        allowNull: false
    },
    quantidade: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: { min: 1, isInt: true }
    },
    dataSolicitacao: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    dataExpedicao: {
        type: DataTypes.DATEONLY,
        defaultValue: null
    },
    status: {
        type: DataTypes.ENUM(
            'PENDENTE', 'EXPEDIDO', 'CANCELADO'
        ),
        allowNull: false,
        defaultValue: 'PENDENTE'
    },
    observacao: { type: DataTypes.STRING }
}, { tableName: 'expedicoes' });

Produto.hasMany(Expedicao, {
    foreignKey: 'produtoId',
    as: 'expedicoes',
    onDelete: 'RESTRICT'
});

Expedicao.belongsTo(Produto, {
    foreignKey: 'produtoId',
    as: 'produto',
    onDelete: 'RESTRICT'
});
