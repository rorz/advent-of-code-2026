def read_file(path: str) -> str:
    with open(path, "r", encoding="utf-8") as file:
        content = file.read()
        return content


# class Node:
#   def __init__(self,data):
#     self.data = data
#     self.next = None

# class LinkedList:
#   def __init__(self):
#     self.head = None

#   def append(node: Node):


def get_next_char(pattern: list[str], idx: int) -> str:
    length = len(pattern)
    clamped = idx % length
    return pattern[clamped]


def part_1(input_data: str):
    # input = read_file("input.txt").strip()
    # input = "obbvb"

    input = list(input_data)

    count = 1
    pattern = list("roygbv")

    for target in input:
        complete = False
        while complete is False:
            next_char = get_next_char(pattern, count)
            print(next_char, target)
            count += 1
            if next_char == target:
                complete = True

    print(count - 1)


def part_2():
    input = read_file("input.txt").strip()
    input = "groovyyoyo"
    input = list(input)

    pattern = list("rvobgy")
    map_to = {}
    map_from = {}
    for idx, c in enumerate(pattern):
        map_to[c] = idx
        map_from[idx] = c

    translation: list[str] = []
    for c in input:
        translation.append(map_to[c])

    translation.sort()

    out: list[str] = []
    for c in translation:
        out.append(map_from[c])

    print(out)
    return out


if __name__ == "__main__":
    part_1("".join(part_2()))
