interface Props {
  choices: readonly string[];
  onSelect: (choice: string) => void;
}

export default function ChoiceButtons({ choices, onSelect }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {choices.map((choice) => (
        <button
          key={choice}
          onClick={() => onSelect(choice)}
          className="border border-blue-200 text-blue-700 hover:bg-blue-50 text-sm px-4 py-2 rounded-full"
        >
          {choice}
        </button>
      ))}
    </div>
  );
}
