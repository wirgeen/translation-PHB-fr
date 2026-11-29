const MODULE_ID = 'translation-PHB-fr';

Hooks.once('babele.init', (babele) => {
  babele.registerConverter('phbContainerCapacity', translateContainerCapacity);

  game.settings.register(MODULE_ID, 'autoRegisterBabel', {
    name: 'Activer automatiquement la traduction via Babele',
    hint: 'Active automatiquement les traductions Babele sans avoir à pointer vers le répertoire contenant les traductions.',
    scope: 'world',
    config: true,
    default: true,
    type: Boolean,
    onChange: () => window.location.reload(),
  });

  if (game.settings.get(MODULE_ID, 'autoRegisterBabel')) {
    autoRegisterBabel();
  }
});

function autoRegisterBabel() {
  game.babele.register({
    module: MODULE_ID,
    lang: 'fr',
    dir: 'compendium/fr'
  });
}

// Foundry can label legacy capacities with the world's unit before translation.
// The PHB entries store the original value in pounds.
function translateContainerCapacity(capacity, pounds) {
  if (!capacity || !Number.isFinite(pounds) || capacity.count) return;
  if (Number(capacity.weight?.value ?? capacity.value) !== pounds) return;

  const metric = game.settings.get('dnd5e', 'metricWeightUnits');
  return {
    ...capacity,
    weight: { ...capacity.weight, value: metric ? pounds / 2 : pounds, units: metric ? 'kg' : 'lb' }
  };
}
