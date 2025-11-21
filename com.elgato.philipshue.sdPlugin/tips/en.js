const Filter = `Select/check resources from ALL bridges to be shown in the scroller.
If no resource is selected, all resources of the selected bridge will be shown. The default resource is the one selected in the 'Lights' control.
You can also type something into the 'Filter' field, to filter the resources by name.
If you type in <i>@selected</i>, only currently selected resources are shown.
If you type in <i>@name:</i> followed by a string, only resources which include this string are shown.
If you type in <i>@type:</i> followed by e.g. 'plug', only resources of this type are shown.`;
const Hint = `If you want to select this resource, click the checkbox.
If you want to select all currently shown resources of this type, click the checkbox with the 'ALT-KEY' pressed.`;
return {Filter, Hint}