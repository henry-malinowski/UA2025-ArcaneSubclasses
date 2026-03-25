const MODULE_ID = "UA2025-ArcaneSubclasses";

Hooks.once("init", () => {
	CONFIG.DND5E.featureTypes.class.subtypes.magicTattoos = "Magic Tattoos";
	CONFIG.DND5E.activityActivationTypes.castASpell = {
		label: "Cast a Spell",
		group: "DND5E.ACTIVATION.Category.Combat",
	};
	CONFIG.DND5E.activityActivationTypes.expendFocus = {
		label: "Expend Focus",
		group: "DND5E.ACTIVATION.Category.Combat",
	};

	game.settings.register(MODULE_ID, "lastVersion", {
		name: "Last Version",
		hint: "The last version checked against to determine whether to show the changelog.",
		scope: "world",
		config: false,
		type: String,
		default: "1.0.0",
	});

	console.log("ua2025-arcane-subclasses.mjs hooked");
});

Hooks.once("ready", async () => {
	const currentVersion = game.modules.get(MODULE_ID).version;
	const lastVersion = game.settings.get(MODULE_ID, "lastVersion");
	if (foundry.utils.isNewerVersion(currentVersion, lastVersion)) {
		const journal = await fromUuid(
			"Compendium.UA2025-ArcaneSubclasses.content.JournalEntry.uaChangelog00000",
		);
		const page = journal.pages.contents.at(-1);
		journal.sheet.render(true, { pageId: page.id });
		game.settings.set(MODULE_ID, "lastVersion", currentVersion);
	}
});
