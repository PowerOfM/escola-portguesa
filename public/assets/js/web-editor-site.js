/**
 * Escola Portuguesa — Site-Specific Collection Renderers for Web Studio Bridge
 * Loaded only inside an authorized Web Studio iframe alongside /bridge.js.
 */
window.__WEB_EDITOR_SITE__ = {
  collectionLabels: {
    teachers: "Teachers List",
    curriculum: "Curriculum Levels",
    calendar: "Saturday Schedule",
    gallery: "Photo Gallery",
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
