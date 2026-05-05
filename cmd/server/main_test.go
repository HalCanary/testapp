package main

import "testing"

func TestSomething(t *testing.T) {
	if count != 0 {
		t.Fatal("wrong count", count)
	}
}
