import { useState } from 'react';
import { FAQ_ITEMS } from '../utils/finance';
import { ToggleSwitch } from './ToggleSwitch';

export function FaqToggleAccordion({ title = 'Key Clarifications' }: { title?: string }) {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section className="bg-[#050406] px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <h2
          className="xd-display-sheen text-center text-3xl font-semibold tracking-[-0.03em] sm:text-5xl"
          style={{ textWrap: 'balance' }}
        >
          {title}
        </h2>

        <div className="mt-12 flex flex-col gap-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="xd-bento-card rounded-2xl transition-colors"
              >
                <div
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  className="flex cursor-pointer items-center justify-between gap-4 px-6 py-5"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={(e) => {
                      e.stopPropagation();
                      setOpenId(isOpen ? '' : item.id);
                    }}
                    className="text-left text-base font-medium text-[#F7F4F6] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C88A7E] sm:text-lg"
                  >
                    {item.question}
                  </button>

                  <ToggleSwitch
                    checked={isOpen}
                    onChange={(next) => setOpenId(next ? item.id : '')}
                    label={`Toggle answer for ${item.question}`}
                    accent="orange"
                  />
                </div>

                {isOpen && (
                  <div className="border-t border-white/[0.06] px-6 pb-5 pt-4">
                    <p className="text-sm leading-relaxed text-[#A69EAB]">{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
