-- Corrige "Gabriela Mendoça" -> "Gabriela Mendonça" nas respostas já salvas
-- (a equipe é guardada como texto livre dentro do JSON de cada campo).
--
-- Rode no Supabase: SQL Editor. Passo 1 só consulta; passo 2 altera.
-- O gatilho de histórico registra a mudança em respostas_log, então dá para
-- ver/desfazer pelo "valor_anterior" se preciso.

-- 1) Conferir quais relatórios/campos têm o nome antigo (não altera nada)
select r.relatorio_id, r.campo_id
from respostas r
where r.valor::text like '%Gabriela Mendoça%';

-- 2) Corrigir (só mexe nas linhas que têm o nome antigo)
update respostas
set valor = replace(valor::text, 'Gabriela Mendoça', 'Gabriela Mendonça')::jsonb
where valor::text like '%Gabriela Mendoça%';

-- 3) Conferir: deve voltar vazio
select relatorio_id, campo_id
from respostas
where valor::text like '%Gabriela Mendoça%';
