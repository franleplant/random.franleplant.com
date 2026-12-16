HUGO := $(if $(wildcard .bin/hugo),.bin/hugo,hugo)

.PHONY: preview new build publish
preview:
	$(HUGO) server --renderToMemory --buildDrafts --buildFuture

new:
	@test -n "$(slug)" || { echo "Usage: make new slug=my-title"; exit 1; }
	$(HUGO) new content "$(slug)/index.md"

build:
	$(HUGO) --cleanDestinationDir --minify --panicOnWarning

publish: build
	@test "$$(git branch --show-current)" = main || { echo 'Publish from main.'; exit 1; }
	@test -z "$$(git status --porcelain)" || { echo 'Commit your changes before publishing.'; exit 1; }
	git push origin main
	npx --yes wrangler@4 deploy
