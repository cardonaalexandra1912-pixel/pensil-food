-- ============================================================================
-- VARIAS CATEGORÍAS POR RECETA
-- ----------------------------------------------------------------------------
-- categoria sigue siendo la principal (la del ícono y la etiqueta).
-- categorias_extra son las demás donde la receta también aparece: unos huevos
-- pericos son Desayunos y también Huevos.
-- ============================================================================
alter table public.recetas add column if not exists categorias_extra text[] not null default '{}';

update public.recetas set categorias_extra = array['Huevos']
where nombre in ('Huevos Pericos', 'Huevos con Salchicha Ranchera', 'Arepita con Huevo Blandito en Cacerola y Chocolate');
