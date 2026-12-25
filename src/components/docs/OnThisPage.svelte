<!-- Links to the headings of the page, with the one being read marked. -->
<script lang="ts">
  import { toc_tree, type TocHeading, type TocNode } from "@mdsvex/plugin-toc";
  import { page } from "$app/state";

  let { headings, label }: { headings: TocHeading[]; label: string } = $props();

  let current = $state<string>();
  let box: HTMLElement;

  // Starts again on another page, and when a link to a heading is followed.
  $effect(() => {
    const linked = page.url.hash;
    const all = headings.flatMap(
      ({ id }) => document.getElementById(id) ?? [],
    );
    const passed = new Set<Element>();
    let atEnd = false;

    function mark() {
      // The last headings often can't scroll up to the line, so at the end of the page they all count.
      const reached = atEnd ? all : all.filter((h) => passed.has(h));
      const followed = reached.find(
        (h) =>
          `#${encodeURI(h.id)}` === linked &&
          h.getBoundingClientRect().bottom > 0,
      );
      current = (followed ?? reached.at(-1))?.id;
    }

    // Watches everything below a line 96px from the top of the window. A heading that isn't there has
    // passed the line. The area goes far below the window, so that a long jump can't skip a heading.
    const line = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) passed.delete(target);
          else passed.add(target);
        }
        mark();
      },
      { rootMargin: "-96px 0px 1000000px 0px" },
    );
    for (const heading of all) line.observe(heading);

    // Watches the area right below the window. The page has ended when nothing of it is left there. A page
    // that fits in the window has no end to reach, so nothing is marked on it.
    const end = new IntersectionObserver(
      (entries) => {
        // A busy browser can report several changes at once. The last one is the newest.
        atEnd = !entries.at(-1)?.isIntersecting && scrollY > 0;
        mark();
      },
      { rootMargin: "-101% 0px 100% 0px" },
    );
    end.observe(document.body);

    return () => {
      line.disconnect();
      end.disconnect();
    };
  });

  // Keeps the marked link in view in a list taller than the window. scrollIntoView() could move the page too.
  $effect(() => {
    const link = current && box.querySelector<HTMLElement>("[aria-current]");
    box.scrollTop = link ? link.offsetTop - box.clientHeight / 2 : 0;
  });
</script>

{#snippet list(nodes: TocNode[])}
  <ul>
    {#each nodes as { id, text, children } (id)}
      <li>
        <a
          class="block border-s-2 border-base-content/20 py-0.5 ps-3 -outline-offset-2 hover:text-base-content hover:underline aria-[current]:border-base-content aria-[current]:text-base-content forced-colors:not-aria-[current]:border-[Canvas]"
          href="#{id}"
          aria-current={id === current ? "location" : undefined}
        >
          {text}
        </a>
        {#if children.length}{@render list(children)}{/if}
      </li>
    {/each}
  </ul>
{/snippet}

<div
  bind:this={box}
  class="sticky top-6 max-h-[calc(100dvh-3rem)] overflow-y-auto text-sm text-base-content/70"
>
  <p class="mb-2 font-semibold text-base-content">{label}</p>
  <nav aria-label={label} class="[&_ul_ul_a]:ps-6 [&_ul_ul_ul_a]:ps-9">
    {@render list(toc_tree(headings))}
  </nav>
</div>
