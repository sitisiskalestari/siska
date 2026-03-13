import sys 
from time import sleep

def print_lyrics():
    line = [
        ("aku yang jatuh cinta", 0.06),
        ("haruskah kau kuberi kesempatan", 0.07),
        ("ingin aku jasdi kekasih yang baik", 0.7),
        ("berikan aku kesempatan oh......", 0.09),
    ]
    delays = [2.5, 3, 2.5, 7.5, 3.5, 4, 3.2, 3.5]

    for i,(line, char_delay) in enumerate(lines):
        for char in line: 
            print(char,end='')
            sys.stdout.flush()
            sleep(char_delay)
            sleep(delays[i])
            print('')

            print_lyrics()
