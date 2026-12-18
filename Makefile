.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1937 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1937 demo

grafico:
	./bin/ara1937 grafico assets/grafico.svg

serve:
	./bin/ara1937 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1937 grafico /tmp/ara1937-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1937-grafico-check.svg
	./bin/ara1937 demo > /dev/null
	./bin/ara1937 compare exemplo/offers.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
