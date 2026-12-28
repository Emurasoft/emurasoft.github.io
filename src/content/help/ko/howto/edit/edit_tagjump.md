# 다른 파일의 줄로 이동하려면

줄에 파일 이름과 줄 번호가 있으면 EmEditor가 해당 파일을 열고 그 줄로 이동할 수 있습니다. 컴파일러의 오류 메시지나 [파일 내 찾기](../search/search_grep)의 결과를 볼 때 유용합니다.

1. 커서를 해당 줄로 이동합니다.
2. **편집** 메뉴에서 [**태그 점프**](../../cmd/edit/tag_jump)를 선택하거나 **F10**(Mac에서는 **⌃⌘J**)을 누릅니다.

EmEditor는 다음 형식을 인식합니다.

```text
C:\Test\sample.txt(12):
C:\Test\sample.txt(12:5):
C:\Test\sample.txt:12:5: message
```

두 번째 숫자는 열입니다.

파일 내 찾기의 결과와 출력 모음에서는 줄을 두 번 클릭해도 됩니다.

## 참조

- [파일에서 문자열을 찾으려면](../search/search_grep)
- [외부 도구를 사용하려면](../customize/tools_external)
