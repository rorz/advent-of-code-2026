from typing import Literal

EXAMPLE_INPUT = """
57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76
"""


def read_file(path: str) -> str:
    with open(path, "r", encoding="utf-8") as file:
        content = file.read()
        return content


def convert_input(input: str) -> list[str]:
    return input.strip().split("\n")


def main(solution: Literal["part_1", "part_2"]):
    # input = convert_input(EXAMPLE_INPUT)
    input = read_file("input.txt")
    input = convert_input(input)

    map: dict[str, int] = {}

    for c in input:
        if c in map:
            map[c] += 1
        else:
            map[c] = 1

    sorted_counts = sorted(
        map.items(), key=lambda kv: kv[1], reverse=solution == "part_1"
    )
    top_three = sorted_counts[:3]

    final_product = 1
    for i in top_three:
        final_product *= int(i[0])

    print(final_product)


if __name__ == "__main__":
    main("part_2")
