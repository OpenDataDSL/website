import React, { useState, useEffect, useCallback } from 'react';
import styles from './InsightGallery.module.css';

// A grid of screenshots with captions. Click one to open it full size,
// then use the arrow keys or buttons to move through the set. Esc closes.
export function InsightGallery({ items }) {
	const [open, setOpen] = useState(-1);
	const close = useCallback(() => setOpen(-1), []);
	const step = useCallback((d) => setOpen((i) => (i + d + items.length) % items.length), [items.length]);

	useEffect(() => {
		if (open < 0) return undefined;
		const onKey = (e) => {
			if (e.key === 'Escape') close();
			if (e.key === 'ArrowRight') step(1);
			if (e.key === 'ArrowLeft') step(-1);
		};
		window.addEventListener('keydown', onKey);
		document.body.style.overflow = 'hidden';
		return () => {
			window.removeEventListener('keydown', onKey);
			document.body.style.overflow = '';
		};
	}, [open, close, step]);

	return (
		<>
			<div className={styles.grid}>
				{items.map((it, i) => (
					<figure key={it.src} className={styles.card}>
						<button type="button" className={styles.thumb} onClick={() => setOpen(i)} aria-label={'Enlarge: ' + it.title}>
							<img src={it.src} alt={it.alt || it.title} loading="lazy" />
						</button>
						<figcaption>
							{it.tab && <span className={styles.tab}>{it.tab}</span>}
							<strong>{it.title}</strong>
							<span>{it.text}</span>
						</figcaption>
					</figure>
				))}
			</div>
			{open >= 0 && (
				<div className={styles.lightbox} role="dialog" aria-modal="true" aria-label={items[open].title} onClick={close}>
					<div className={styles.frame} onClick={(e) => e.stopPropagation()}>
						<img src={items[open].src} alt={items[open].alt || items[open].title} />
						<div className={styles.caption}>
							<span><strong>{items[open].title}</strong> {items[open].text}</span>
							<span className={styles.count}>{open + 1} / {items.length}</span>
						</div>
					</div>
					<button type="button" className={styles.prev} onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous"><i className="bi bi-chevron-left" /></button>
					<button type="button" className={styles.next} onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next"><i className="bi bi-chevron-right" /></button>
					<button type="button" className={styles.close} onClick={close} aria-label="Close"><i className="bi bi-x-lg" /></button>
				</div>
			)}
		</>
	);
}
