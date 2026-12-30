/**
 * Escola Portuguesa — Site-Specific Collection Renderers for Web Studio Bridge
 * Loaded only inside an authorized Web Studio iframe alongside /bridge.js.
 */
window.__WEB_STUDIO_SITE__ = {
  collectionLabels: {
    teachers: "Teachers List",
    curriculum: "Curriculum Levels",
    calendar: "Saturday Schedule",
    gallery: "General Photo Gallery",
    events: "Events & Photo Albums",
  },
  collectionRenderers: {
    teachers(items, { escapeHtml, activeEditEl }) {
      const container = document.querySelector(
        '.about-teachers-list[data-edit-collection="teachers"]'
      );
      if (!container || (activeEditEl && container.contains(activeEditEl))) {
        return false;
      }
      container.innerHTML = items
        .map((t) => {
          if (t.isMarkdown) {
            const imgHtml = t.previewImage
              ? `<img src="${escapeHtml(t.previewImage)}" alt="${escapeHtml(t.name)}" data-edit="${escapeHtml(t.filePath)}#frontmatter.image" data-edit-type="image" />`
              : `<div class="teacher-card-image-placeholder"></div>`;
            return `
              <article class="teacher-card" id="teacher-${escapeHtml(String(t.name || "").toLowerCase())}" data-edit-item="${escapeHtml(t.filePath)}">
                <div class="teacher-card-image">${imgHtml}</div>
                <div class="teacher-card-text">
                  <h3 data-edit="${escapeHtml(t.filePath)}#frontmatter.name">${escapeHtml(t.name)}</h3>
                  <div class="teacher-card-bio" data-edit="${escapeHtml(t.filePath)}#body" data-edit-type="markdown">${t.renderedBioHtml || ""}</div>
                </div>
              </article>
            `;
          }
          const bioHtml = (Array.isArray(t.bio) ? t.bio : [])
            .map(
              (p, j) =>
                `<p data-edit="${escapeHtml(t.filePath)}#bio.${j}">${escapeHtml(p)}</p>`
            )
            .join("");
          const imgHtml = t.previewImage
            ? `<img src="${escapeHtml(t.previewImage)}" alt="${escapeHtml(t.name)}" data-edit="${escapeHtml(t.filePath)}#image" data-edit-type="image" />`
            : `<div class="teacher-card-image-placeholder"></div>`;
          return `
            <article class="teacher-card" id="teacher-${escapeHtml(String(t.name || "").toLowerCase())}" data-edit-item="${escapeHtml(t.filePath)}">
              <div class="teacher-card-image">${imgHtml}</div>
              <div class="teacher-card-text">
                <h3 data-edit="${escapeHtml(t.filePath)}#name">${escapeHtml(t.name)}</h3>
                ${bioHtml}
              </div>
            </article>
          `;
        })
        .join("");
      return true;
    },

    curriculum(items, { escapeHtml, activeEditEl }) {
      const homePills = document.querySelector(
        '.home-curriculum-pills[data-edit-collection="curriculum"]'
      );
      const childrenLevels = document.querySelector(
        'section.curriculum-levels[data-edit-collection="curriculum"]'
      );
      let applied = false;

      if (homePills && (!activeEditEl || !homePills.contains(activeEditEl))) {
        homePills.innerHTML = items
          .map(
            (lvl, idx) =>
              `<a href="/children#${escapeHtml(lvl.slug)}" class="pill pill-${(idx % 6) + 1}" data-edit="${escapeHtml(lvl.filePath)}#frontmatter.title">${escapeHtml(lvl.title)}</a>`
          )
          .join("");
        applied = true;
      }

      if (
        childrenLevels &&
        (!activeEditEl || !childrenLevels.contains(activeEditEl))
      ) {
        childrenLevels.innerHTML = items
          .map((lvl, idx) => {
            const teacherHtml = lvl.teacher
              ? `<p class="curriculum-teacher">Professora: <a href="/about#teacher-${escapeHtml(String(lvl.teacher).toLowerCase())}" data-edit="${escapeHtml(lvl.filePath)}#frontmatter.teacher">${escapeHtml(lvl.teacher)}</a></p>`
              : "";
            return `
              <div class="container curriculum-detail" id="${escapeHtml(lvl.slug)}" data-edit-item="${escapeHtml(lvl.filePath)}">
                <div class="curriculum-detail-header">
                  <div>
                    <h2 data-edit="${escapeHtml(lvl.filePath)}#frontmatter.title">${escapeHtml(lvl.title)}</h2>
                    ${teacherHtml}
                  </div>
                </div>
                <div class="curriculum-detail-body" data-edit="${escapeHtml(lvl.filePath)}#body" data-edit-type="markdown">${lvl.renderedHtml || ""}</div>
              </div>
              <div class="curriculum-separator" style="background-image: url('/assets/separators/bluetile${(idx % 6) + 1}.webp')"></div>
            `;
          })
          .join("");
        applied = true;
      }

      return applied;
    },

    events(items, { escapeHtml, activeEditEl }) {
      const grid = document.querySelector(
        '.events-grid[data-edit-collection="events"]'
      );
      if (!grid || (activeEditEl && grid.contains(activeEditEl))) {
        return false;
      }

      const MONTHS_SHORT = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ];

      const MONTHS_LONG = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
      ];

      const formatDate = (iso) => {
        if (!iso) return { day: "", month: "", long: "" };
        const d = new Date(`${iso}T12:00:00`);
        if (isNaN(d.getTime())) return { day: "", month: "", long: iso };
        return {
          day: String(d.getDate()),
          month: MONTHS_SHORT[d.getMonth()],
          long: `${MONTHS_LONG[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`,
        };
      };

      const publishedCount = items.filter((ev) => !ev.draft).length;
      const hasPublished = publishedCount > 0 ? "true" : "false";
      const hasAny = items.length > 0 ? "true" : "false";

      grid.setAttribute("data-published-count", String(publishedCount));
      grid.setAttribute("data-total-count", String(items.length));

      const eventsSection = grid.closest(".gallery-events");
      if (eventsSection) {
        eventsSection.setAttribute("data-has-published-events", hasPublished);
      }
      const gallerySection = document.querySelector(".gallery-section");
      if (gallerySection) {
        gallerySection.setAttribute("data-has-published-events", hasPublished);
        gallerySection.setAttribute("data-has-any-events", hasAny);
      }

      const readMoreLabel =
        grid.querySelector(".event-card-link")?.textContent?.trim() ||
        "View event & photos";

      grid.innerHTML = items
        .map((ev) => {
          const slug = String(ev.slug || "").replace(/\.md$/, "");
          const filePath = ev.filePath || `src/data/events/${slug}.md`;
          const date = formatDate(ev.date);
          const isDraft = Boolean(ev.draft);
          const photoCount = Array.isArray(ev.photos) ? ev.photos.length : 0;
          const imgHtml = ev.previewImage
            ? `<img src="${escapeHtml(ev.previewImage)}" alt="${escapeHtml(ev.title || "")}" loading="lazy" data-edit="${escapeHtml(filePath)}#frontmatter.image" data-edit-type="image" />`
            : "";
          const dateHtml = ev.date
            ? `<span class="event-card-date"><span class="event-date-day">${escapeHtml(date.day)}</span><span class="event-date-month">${escapeHtml(date.month)}</span></span>`
            : "";
          const draftBadgeHtml = isDraft
            ? `<span class="event-draft-badge">Draft — hidden from public</span>`
            : "";
          const photosBadgeHtml =
            photoCount > 0
              ? `<span class="event-card-photos-badge"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" /><circle cx="12" cy="13" r="3" /></svg><span>${photoCount} ${photoCount === 1 ? "photo" : "photos"}</span></span>`
              : "";
          const eyebrowHtml = date.long
            ? `<span class="event-card-eyebrow" data-edit="${escapeHtml(filePath)}#frontmatter.date">${escapeHtml(date.long)}</span>`
            : "";
          return `
            <article class="event-card${isDraft ? " event-card--draft" : ""}" data-edit-item="${escapeHtml(filePath)}"${isDraft ? ' data-event-draft="true"' : ""}>
              <a href="/gallery/${escapeHtml(slug)}/" class="event-card-image" aria-label="${escapeHtml(ev.title || "")}">
                ${imgHtml}
                ${dateHtml}
                ${draftBadgeHtml}
                ${photosBadgeHtml}
              </a>
              <div class="event-card-body">
                ${eyebrowHtml}
                <h3 data-edit="${escapeHtml(filePath)}#frontmatter.title"><a href="/gallery/${escapeHtml(slug)}/">${escapeHtml(ev.title || "")}</a></h3>
                <p class="event-card-excerpt" data-edit="${escapeHtml(filePath)}#frontmatter.excerpt">${escapeHtml(ev.excerpt || "")}</p>
                <a href="/gallery/${escapeHtml(slug)}/" class="event-card-link" data-edit="src/data/gallery.json#readMoreLabel">${escapeHtml(readMoreLabel)}</a>
              </div>
            </article>
          `;
        })
        .join("");
      return true;
    },

    calendarGroups(groups, { escapeHtml, activeEditEl }) {
      const calContainer = document.querySelector(
        '.calendar-schedule[data-edit-collection="calendar"]'
      );
      if (
        !calContainer ||
        (activeEditEl && calContainer.contains(activeEditEl))
      ) {
        return false;
      }
      calContainer.innerHTML = groups
        .map((group) => {
          const itemsHtml = group.items
            .map((item) => {
              const classes = `calendar-item${item.school ? "" : " calendar-item--no-school"}${item.highlight ? " calendar-item--highlight" : ""}`;
              let contentHtml = "";
              if (item.school) {
                contentHtml = item.note
                  ? `<span class="calendar-item-note" data-edit="src/data/calendar.json#${item.index}.note">${escapeHtml(item.note)}</span>`
                  : `<span class="calendar-item-regular">Class</span>`;
              } else {
                contentHtml = `<span class="calendar-item-no-school">No school${
                  item.note
                    ? ` — <span data-edit="src/data/calendar.json#${item.index}.note">${escapeHtml(item.note)}</span>`
                    : ""
                }</span>`;
              }
              return `
                <div class="${classes}" data-edit-item="src/data/calendar.json#${item.index}">
                  <div class="calendar-item-date"><span class="calendar-item-day">${escapeHtml(item.day)}</span></div>
                  <div class="calendar-item-content">${contentHtml}</div>
                </div>
              `;
            })
            .join("");
          return `
            <div class="calendar-month-group">
              <h3 class="calendar-month-header">${escapeHtml(group.label)}</h3>
              <div class="calendar-list">${itemsHtml}</div>
            </div>
          `;
        })
        .join("");
      return true;
    },
  },
};
