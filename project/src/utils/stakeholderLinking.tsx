import { stakeholdersData } from '../data/stakeholdersData';

export function renderTextWithStakeholderLinks(
  text: string,
  onStakeholderClick: (stakeholderId: string) => void
): React.ReactNode {
  const stakeholderNames = stakeholdersData.map(s => ({
    id: s.id,
    name: s.name
  }));

  let remainingText = text;
  const parts: React.ReactNode[] = [];
  let key = 0;

  while (remainingText.length > 0) {
    let foundMatch = false;

    for (const stakeholder of stakeholderNames) {
      const index = remainingText.indexOf(stakeholder.name);

      if (index === 0) {
        parts.push(
          <button
            key={key++}
            onClick={(e) => {
              e.stopPropagation();
              onStakeholderClick(stakeholder.id);
            }}
            className="text-blue-600 hover:text-blue-700 font-medium underline decoration-blue-600 hover:decoration-blue-700 underline-offset-2 transition-colors"
          >
            {stakeholder.name}
          </button>
        );
        remainingText = remainingText.slice(stakeholder.name.length);
        foundMatch = true;
        break;
      }

      if (index > 0) {
        const beforeMatch = remainingText.slice(0, index);
        parts.push(<span key={key++}>{beforeMatch}</span>);
        remainingText = remainingText.slice(index);
        foundMatch = true;
        break;
      }
    }

    if (!foundMatch) {
      parts.push(<span key={key++}>{remainingText}</span>);
      break;
    }
  }

  return <>{parts}</>;
}
