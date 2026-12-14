import { titleBlock } from '../../lib/home';
import DrawIn from '../DrawIn';

// "Title block" ở góc bản vẽ kỹ thuật (v2 L3 FR-2): nhãn mono + giá trị, viền vẽ dần một lần.
// Là <dl> thật nên screen reader đọc theo cặp nhãn–giá trị; không JS vẫn hiện đủ.
export default function TitleBlock() {
  return (
    <div data-title-block>
      <DrawIn className="bg-surface">
        <p className="border-b border-line px-4 py-2.5 font-mono text-caption uppercase tracking-[0.14em] text-accent">
          Title block
        </p>
        <dl className="grid grid-cols-1 sm:grid-cols-2">
          {titleBlock.map((row, i) => (
            <div
              key={row.label}
              className={
                'flex min-w-0 flex-col gap-1 border-line px-4 py-3 ' +
                // 2 cột từ sm: ô chẵn có viền phải; ô cuối lẻ chiếm cả hàng.
                (i < titleBlock.length - 1 ? 'border-b ' : '') +
                (i % 2 === 0 && i < titleBlock.length - 1 ? 'sm:border-r ' : '') +
                (i === titleBlock.length - 1 && titleBlock.length % 2 === 1 ? 'sm:col-span-2' : '')
              }
            >
              <dt className="font-mono text-caption uppercase tracking-[0.14em] text-muted">{row.label}</dt>
              <dd className="text-body-s font-medium text-fg">{row.value}</dd>
            </div>
          ))}
        </dl>
      </DrawIn>
    </div>
  );
}
