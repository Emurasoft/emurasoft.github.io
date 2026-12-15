# 새 그룹 명령

## 요약

현재 문서를 통합 창으로부터 새 그룹으로 분리합니다.

## 설명

현재 문서를 통합 창(탭 그룹)에서 분리하여 새 그룹으로 만듭니다. 이는 탭을 현재 EmEditor 창 밖으로 끌어 놓은 후 메시지가 표시될 때 **새 그룹**을
선택하는 것과 같습니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **창** \> **그룹** \> **새 그룹**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_NEW_GROUP (4391)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4391);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4391
```
