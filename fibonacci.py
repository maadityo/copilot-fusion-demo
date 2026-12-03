import argparse


def fibonacci(count):
    """Yield the first count numbers in the Fibonacci sequence."""
    first, second = 0, 1
    for _ in range(count):
        yield first
        first, second = second, first + second


def main():
    parser = argparse.ArgumentParser(description="Generate Fibonacci numbers.")
    parser.add_argument(
        "count",
        nargs="?",
        type=int,
        default=10,
        help="number of terms to generate (default: 10)",
    )
    args = parser.parse_args()

    if args.count < 0:
        parser.error("count must be non-negative")

    print(" ".join(str(number) for number in fibonacci(args.count)))


if __name__ == "__main__":
    main()
