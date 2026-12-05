#include <stdio.h>
#include <stdbool.h>

int main() {
  FILE *fp = fopen("./input.txt", "r");
  int N = 1024;

  int counts[1000] = {0};
  char reading[N];

  while (fgets(reading, N, fp)) {
    int c = 0;
    for (int i = 0; (i < N) && reading[i]; i++) {
      if (reading[i] == 0xa) {
        counts[c]++;
        c = 0;
        continue;
      }
      c *= 10;
      c += (int)(reading[i] - '0');
    }
  }
  int max_counts[3] = {0};
  int maxes[3] = {0};
  for (int i = 0; i < sizeof(counts)/sizeof(int); i++) {
    if (counts[i] >= max_counts[0]) {
      maxes[2] = maxes[1];
      maxes[1] = maxes[0];
      maxes[0] = i;

      max_counts[2] = max_counts[1];
      max_counts[1] = max_counts[0];
      max_counts[0] = counts[i];
    }
  }
  printf("%d, %d, %d\n", maxes[0], maxes[1], maxes[2]);
  printf("%d\n", maxes[0] * maxes[1] * maxes[2]);
}
