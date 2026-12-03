import argparse
import json
from collections.abc import Callable, Iterable, Iterator

from fibonacci import fibonacci


def demo_cascade(faulty_draft: bool) -> None:
    expected = {5: [0, 1, 1, 2, 3], 0: []}
    draft = {
        count: "null" if faulty_draft and count == 0 else json.dumps(list(fibonacci(count)))
        for count in expected
    }
    print(f"Draf model efisien: 5 suku -> {draft[5]}; 0 suku -> {draft[0]}")

    for count, numbers in expected.items():
        if json.loads(draft[count]) != numbers:
            print(f"Pengecekan: GAGAL. {count} suku harus menghasilkan {json.dumps(numbers)}.")
            stronger_result = json.dumps(list(fibonacci(count)))
            print(f"Eskalasi ke model yang lebih kuat: {count} suku -> {stronger_result}")
            return

    print("Pengecekan: LULUS. Draf diterima tanpa eskalasi.")


def first_line(render: Callable[[Iterable[int]], Iterator[str]]) -> tuple[str, int]:
    terms_read = 0

    def counted_terms() -> Iterator[int]:
        nonlocal terms_read
        for number in fibonacci(5):
            terms_read += 1
            yield number

    line = next(render(counted_terms()))
    return line, terms_read


def demo_critique() -> None:
    line, count = first_line(lambda numbers: map(str, list(numbers)))
    print(f"Draf model awal: baris pertama ({line}) siap setelah {count} suku dibaca.")
    print("Review independen: jangan tampung seluruh deret sebelum menyiapkan baris pertama.")
    line, count = first_line(lambda numbers: map(str, numbers))
    print(f"Revisi model awal: baris pertama ({line}) siap setelah {count} suku dibaca.")


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Simulasi lokal pola Copilot Fusion. Tidak memakai model AI."
    )
    parser.add_argument(
        "pola", choices=("single", "cascade-accept", "cascade-escalate", "critique")
    )
    args = parser.parse_args()

    print(f"SIMULASI LOKAL (tanpa model AI): {args.pola}")
    if args.pola == "single":
        print("Model tunggal:", " ".join(str(number) for number in fibonacci(5)))
    elif args.pola == "critique":
        demo_critique()
    else:
        demo_cascade(faulty_draft=args.pola == "cascade-escalate")


if __name__ == "__main__":
    main()
