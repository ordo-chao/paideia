// Models/UserSession.js

import { DataTypes } from 'sequelize';
import sequelize from '../utils/db.util.js';

const UserSession = sequelize.define(
  'user_sessions',
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      allowNull: false,
    },

    user_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },

    token_hash: {
      type: DataTypes.TEXT,
      allowNull: false,
    },

    expires_at: {
      type: DataTypes.DATE,
      allowNull: false,
    },

    revoked_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },

    last_used_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },

    created_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: 'user_sessions',
    freezeTableName: true,

    // The migration manages the timestamps.
    timestamps: false,

    indexes: [
      {
        unique: true,
        fields: ['token_hash'],
      },
      {
        fields: ['user_id'],
      },
      {
        fields: ['expires_at'],
      },
    ],
  }
);

export default UserSession;