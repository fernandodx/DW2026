CREATE TABLE IF NOT EXISTS pedidos (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(60) NOT NULL,
  camisa JSONB NOT NULL,
  tamanho JSONB NOT NULL,
  personalizado BOOLEAN NOT NULL DEFAULT FALSE,
  estampa_nome VARCHAR(12),
  estampa_numero INTEGER CHECK (estampa_numero BETWEEN 0 AND 99),
  estampa_valor NUMERIC(10, 2),
  personalizacoes JSONB NOT NULL DEFAULT '[]',
  acessorios JSONB NOT NULL DEFAULT '[]',
  valor_total NUMERIC(10, 2) NOT NULL,
  status_id INTEGER NOT NULL DEFAULT 1,
  criado_em TIMESTAMP NOT NULL DEFAULT NOW()
);
