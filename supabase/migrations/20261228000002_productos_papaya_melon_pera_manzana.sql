-- Papaya, melón, pera y manzana (roja) para el desayuno de frutas, con su
-- nutrición y pesos. «Manzana» sola deja de contar como manzana verde.
update public.productos set alias = array['manzana verde'] where nombre = 'Manzana verde';
insert into public.productos (nombre, seccion, unidad_compra, unidad_compra_plural, despensa, se_compra, equivalencias, alias, nutricion, gramos) values
 ('Manzana', 'Frutas y verduras', 'unidad', 'unidades', false, true, '{}'::jsonb, array['manzana', 'manzana roja'],
  '{"kcal": 52, "proteina": 0.3, "carbohidratos": 14, "grasa": 0.2, "fibra": 2.4, "azucar": 10}'::jsonb, '{"unidad": 180, "taza": 125}'::jsonb),
 ('Papaya', 'Frutas y verduras', 'unidad', 'unidades', false, true, '{"taza": 0.12}'::jsonb, array['papaya'],
  '{"kcal": 43, "proteina": 0.5, "carbohidratos": 11, "grasa": 0.3, "fibra": 1.7, "azucar": 7.8}'::jsonb, '{"taza": 145, "unidad": 1200}'::jsonb),
 ('Melón', 'Frutas y verduras', 'unidad', 'unidades', false, true, '{"taza": 0.15}'::jsonb, array['melón'],
  '{"kcal": 34, "proteina": 0.8, "carbohidratos": 8.2, "grasa": 0.2, "fibra": 0.9, "azucar": 7.9}'::jsonb, '{"taza": 160, "unidad": 1000}'::jsonb),
 ('Pera', 'Frutas y verduras', 'unidad', 'unidades', false, true, '{}'::jsonb, array['pera'],
  '{"kcal": 57, "proteina": 0.4, "carbohidratos": 15, "grasa": 0.1, "fibra": 3.1, "azucar": 10}'::jsonb, '{"unidad": 180}'::jsonb);
