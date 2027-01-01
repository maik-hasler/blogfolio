import { VIEW_WIDTH, center, entryTo, getLevel, levelIntro, levelsFor, renderLevel, trail, type C4Level, type LevelId } from '../lib/afunto-c4';

/**
 * Makes the server-rendered Afunto diagram explorable: tapping a box with a
 * deeper level zooms into it and shows its sentence above the new level; any
 * other box shows its sentence in a small card.
 */
export function mountAfuntoDiagram(root: HTMLElement): void {
  const stage = root.querySelector<HTMLElement>('[data-c4-stage]');
  const crumbs = root.querySelector<HTMLElement>('[data-c4-crumbs]');
  const intro = root.querySelector<HTMLElement>('[data-c4-intro]');
  const info = root.querySelector<HTMLElement>('[data-c4-info]');
  if (!stage || !crumbs || !intro || !info) return;

  const lang = root.dataset.lang === 'de' ? 'de' : 'en';
  const levels = levelsFor(lang);
  let current: C4Level = levels[0];
  const closeLabel = root.dataset.closeLabel ?? 'Close';
  let selected: string | null = null;

  const levelButton = (level: C4Level, label: string) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.level = level.id;
    button.textContent = label;
    return button;
  };
  const backButton = (level: C4Level) => {
    const button = levelButton(level, '←');
    button.setAttribute('aria-label', `${root.dataset.backLabel ?? 'Back to'} ${level.crumb}`);
    return button;
  };
  const slash = () => {
    const mark = document.createElement('i');
    mark.setAttribute('aria-hidden', 'true');
    mark.textContent = '/';
    return mark;
  };

  const renderIntro = () => {
    const text = levelIntro(current.id, levels);
    intro.textContent = text ?? '';
    intro.hidden = !text;
  };

  /** One clear way back first, then the path to where you are. */
  const renderCrumbs = () => {
    const path = trail(current.id, levels);
    const depth = path.length - 1;
    // The top level needs no trail; it appears once there is a way back.
    crumbs.hidden = depth === 0;
    if (depth === 0) return crumbs.replaceChildren();
    crumbs.replaceChildren(
      backButton(path[depth - 1]),
      ...path.flatMap((level, i) => {
        const parts: Node[] = [];
        if (i > 0) parts.push(slash());
        if (i === depth) {
          const here = document.createElement('span');
          here.setAttribute('aria-current', 'step');
          here.textContent = level.crumb;
          parts.push(here);
        } else {
          parts.push(levelButton(level, level.crumb));
        }
        return parts;
      }),
    );
  };

  const renderInfo = () => {
    const node = selected ? current.nodes.find((n) => n.id === selected) : undefined;
    info.replaceChildren();
    // Re-adding the class replays the fade-in for every newly picked box.
    info.classList.remove('is-detail');
    void info.offsetWidth;
    info.classList.toggle('is-detail', Boolean(node));
    if (!node) return;
    const title = document.createElement('b');
    title.textContent = `${node.title}. `;
    const text = document.createElement('span');
    text.append(title, node.text);
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'c4__close';
    close.setAttribute('aria-label', closeLabel);
    close.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M5 5l10 10M15 5L5 15"/></svg>';
    close.addEventListener('click', (event) => {
      event.stopPropagation();
      deselect();
    });
    info.append(text, close);
    placeInfo(node.id);
  };

  /** Hangs the card just under the selected box, overlapping its lower edge, kept roughly inside the diagram. */
  const placeInfo = (id: string) => {
    const box = info.offsetParent as HTMLElement | null;
    const target = stage.lastElementChild?.querySelector(`[data-node="${id}"]`);
    if (!box || !target) return;
    const boxRect = box.getBoundingClientRect();
    const nodeRect = target.getBoundingClientRect();
    const overhang = 16;
    const left = Math.min(Math.max(nodeRect.left - boxRect.left + 8, -overhang), boxRect.width - info.offsetWidth + overhang);
    info.style.left = `${left}px`;
    info.style.top = `${nodeRect.bottom - boxRect.top - 8}px`;
  };

  const show = (id: LevelId, zoomFrom?: string) => {
    // Keyboard users keep their place: focus moves into the new level.
    const hadFocus = root.contains(document.activeElement);
    const next = getLevel(id, levels);
    const from = current.id;
    const dir = trail(next.id, levels).length >= trail(current.id, levels).length ? 'in' : 'out';
    current = next;
    selected = null;

    const old = stage.lastElementChild as HTMLElement | null;
    const layer = document.createElement('div');
    layer.className = `c4-layer is-enter-${dir}`;
    if (zoomFrom) layer.style.transformOrigin = zoomFrom;
    layer.innerHTML = renderLevel(next, lang);
    stage.style.aspectRatio = `${VIEW_WIDTH} / ${next.h}`;
    stage.append(layer);
    if (old) {
      if (zoomFrom) old.style.transformOrigin = zoomFrom;
      old.classList.add(`is-leave-${dir}`);
      setTimeout(() => old.remove(), 450);
    }
    requestAnimationFrame(() => requestAnimationFrame(() => layer.classList.remove(`is-enter-${dir}`)));
    renderCrumbs();
    renderIntro();
    renderInfo();
    if (!hadFocus) return;
    // On the way back up, focus returns to the box that was opened.
    const origin = entryTo(from, next, levels);
    const target = origin ? `[data-node="${origin.id}"]` : '[data-node]';
    layer.querySelector<SVGGElement>(target)?.focus({ preventScroll: true });
  };

  const select = (id: string | null) => {
    selected = selected === id ? null : id;
    const layer = stage.lastElementChild;
    if (!layer) return;
    layer.classList.toggle('has-selection', selected !== null);
    layer.querySelectorAll<SVGGElement>('[data-node]').forEach((g) => g.classList.toggle('is-selected', g.dataset.node === selected));
    layer.querySelectorAll<SVGGElement>('.c4-edge').forEach((g) => {
      g.classList.toggle('is-hot', selected !== null && (g.dataset.from === selected || g.dataset.to === selected));
    });
    renderInfo();
  };

  /** Closes the card and, if focus was inside it, hands focus back to the box that opened it. */
  const deselect = () => {
    const id = selected;
    const focusInCard = info?.contains(document.activeElement) ?? false;
    select(null);
    if (focusInCard && id) stage.lastElementChild?.querySelector<SVGGElement>(`[data-node="${id}"]`)?.focus({ preventScroll: true });
  };

  const activate = (id: string) => {
    const node = current.nodes.find((n) => n.id === id);
    if (!node) return;
    if (node.drill) {
      const [cx, cy] = center(node);
      show(node.drill, `${(cx / VIEW_WIDTH) * 100}% ${(cy / current.h) * 100}%`);
      return;
    }
    select(id);
  };

  root.addEventListener('click', (event) => {
    const target = event.target as Element;
    const level = target.closest<HTMLElement>('[data-level]');
    if (level) return show(level.dataset.level as LevelId);
    const node = target.closest<SVGGElement>('[data-node]');
    if (node?.dataset.node) return activate(node.dataset.node);
    if (target.closest('[data-c4-stage]') && selected) select(null);
  });
  root.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && selected) {
      deselect();
      return;
    }
    const node = (event.target as Element).closest?.<SVGGElement>('[data-node]');
    if (node?.dataset.node && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      activate(node.dataset.node);
    }
  });

  renderCrumbs();
  renderIntro();
  renderInfo();
}
