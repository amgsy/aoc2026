#include <stdio.h>
#include <stdbool.h>

void sort(int counts[3], int values[3]) {
 for (int i = 0; i < 3; i++) {
   for (int j = 0; j < 3; j++) {
     if (i == j) continue;

     if (counts[i] <= counts[j]) {
      int t = counts[i];
      int q = values[i];
      counts[i] = counts[j];
      counts[j] = t;
      values[i] = values[j];
      values[j] = q;
     }
   }
 }
}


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

  int min_counts[3] = {1 << 16, 1 << 16, 1 << 16};
  int mins[3] = {1 << 16, 1 << 16, 1 << 16};
  for (int i = 0; i < sizeof(counts)/sizeof(int); i++) {
    if (counts[i] == 0) {
     continue;
    }
    if (min_counts[2] >= counts[i]) {
      mins[2] = mins[1];
      mins[1] = mins[0];
      mins[0] = i;

      min_counts[2] = min_counts[1];
      min_counts[1] = min_counts[0];
      min_counts[0] = counts[i];

      sort(min_counts, mins);
    }
  }
  printf("%d, %d, %d\n", mins[0], mins[1], mins[2]);
  printf("%d, %d, %d\n", counts[mins[0]], counts[mins[1]], counts[mins[2]]);
  printf("%d\n", mins[0] * mins[1] * mins[2]);
}
