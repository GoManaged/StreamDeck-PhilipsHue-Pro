const Filter = `Sélectionnez/vérifiez les ressources de TOUS les ponts à afficher dans le défilement.
Si aucune ressource n'est sélectionnée, toutes les ressources du pont sélectionné seront affichées. La ressource par défaut est celle sélectionnée dans le contrôle 'Lights'.
Vous pouvez également taper quelque chose dans le champ 'Filter' pour filtrer les ressources par nom.
Si vous tapez <i>@selected</i>, seules les ressources actuellement sélectionnées sont affichées.
Si vous tapez <i>@name:</i> suivi d'une chaîne de caractères, seules les ressources contenant cette chaîne sont affichées.
Si vous tapez <i>@type:</i> suivi par exemple de 'plug', seules les ressources de ce type sont affichées.`;
const Hint = `Si vous souhaitez sélectionner cette ressource, cliquez sur la case à cocher.
Si vous souhaitez sélectionner toutes les ressources actuellement affichées de ce type, cliquez sur la case à cocher en maintenant la touche 'ALT' enfoncée.`;
return { Filter, Hint };