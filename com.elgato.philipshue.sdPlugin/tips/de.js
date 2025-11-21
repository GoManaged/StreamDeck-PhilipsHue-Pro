const Filter = `Wählen/Überprüfen Sie Ressourcen von ALLEN Bridges aus, die im Scroller angezeigt werden sollen.
Wenn keine Ressource ausgewählt ist, werden alle Ressourcen der ausgewählten Bridge angezeigt. Die Standardressource ist die in der 'Lights'-Steuerung ausgewählte Ressource.
Sie können auch etwas in das 'Filter'-Feld eingeben, um die Ressourcen nach Namen zu filtern.
Wenn Sie <i>@selected</i> eingeben, werden nur die derzeit ausgewählten Ressourcen angezeigt.
Wenn Sie <i>@name:</i> gefolgt von einer Zeichenkette eingeben, werden nur Ressourcen angezeigt, die diese Zeichenkette enthalten.
Wenn Sie <i>@type:</i> gefolgt von z.B. 'plug' eingeben, werden nur Ressourcen dieses Typs angezeigt.`;
const Hint = `Wenn Sie diese Ressource auswählen möchten, klicken Sie auf das Kontrollkästchen.
Wenn Sie alle derzeit angezeigten Ressourcen dieses Typs auswählen möchten, klicken Sie mit der 'ALT-TASTE' auf das Kontrollkästchen.`
return {
    Filter,
    Hint
};