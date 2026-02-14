package main

import (
    "fmt"
    "sync"
)

func worker(nums []int, ch chan int, wg *sync.WaitGroup) {
    defer wg.Done()
    sum := 0
    for _, n := range nums {
        if n%2 == 0 {
            sum += n
        }
    }
    ch <- sum
}

func main() {
    arr := []int{8, 1, 6, 3, 66, 1, 8, 5, 10, 12, 14, 15, 20, 22, 24, 25}

    ch := make(chan int, 4)
    var wg sync.WaitGroup

    size := len(arr) / 4
    for i := 0; i < 4; i++ {
        start := i * size
        end := start + size
        if i == 3 { 
            end = len(arr)
        }
        wg.Add(1)
        go worker(arr[start:end], ch, &wg)
    }

    wg.Wait()
    close(ch)

    total := 0
    for sum := range ch {
        total += sum
    }

    fmt.Println("Jumlah bilangan genap:", total)
}
