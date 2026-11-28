# Reglas del Proyecto

## Flujo de trabajo obligatorio
1. **Prototipo y vista previa primero (sin tocar Git):** Ante cualquier nueva pantalla, cambio o funcionalidad, implementa la propuesta en local (o en una rama/vista de prueba sin alterar el historial de Git) y ábrela inmediatamente en tu navegador integrado para que pueda revisarla y probarla visualmente.
2. **Prohibido subir sin aprobación:** Nunca ejecutes `git commit`, `git push` ni fusiones cambios definitivos mientras estemos iterando en la vista previa.
3. **Implementación final y GitHub:** Solo cuando yo confirme explícitamente que todo se ve y funciona bien, realiza la integración final limpia en el proyecto, verifica que `npm run build` compile sin errores, y ejecuta `git commit` + `git push` al repositorio remoto.

## Estándar de Diseño UI/UX
- Al construir o modificar interfaces, aplica la skill `emil-design-eng` para animaciones e interacciones limpias.
- Antes de presentar la vista previa final, ejecuta una revisión con `/impeccable audit` y `/impeccable polish` cuidando jerarquía, contraste y responsive (Desktop, Tablet y Mobile).
- Respeta siempre el archivo `DESIGN.md` del proyecto cuando exista.
