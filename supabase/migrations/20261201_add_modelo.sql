-- Qual dos 4 modelos de termo foi assinado. Preenchido pelas rotas /api/sign-<modelo>.
-- Nulo nos registros anteriores a 01/12/2026 (o banco não guardava o modelo).
-- Aplicar ANTES de publicar o código que grava a coluna: sem ela, o insert falha
-- e a influenciadora não consegue assinar.
ALTER TABLE termos_assinados ADD COLUMN IF NOT EXISTS modelo text;

ALTER TABLE termos_assinados DROP CONSTRAINT IF EXISTS termos_assinados_modelo_check;
ALTER TABLE termos_assinados ADD CONSTRAINT termos_assinados_modelo_check
  CHECK (modelo IS NULL OR modelo IN ('comissionado', 'comissionado-canfora', 'cache-fixo', 'permuta'));
