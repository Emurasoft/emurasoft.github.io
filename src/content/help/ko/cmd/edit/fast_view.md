# 빠른 보기 명령

## 요약

대용량 파일에 대해 일반 모드와 빠른 보기 모드 사이를 전환합니다.

## 설명

현재 문서를 빠른 보기 모드로 다시 열거나, 문서가 이미 빠른 보기 모드이면 일반 모드로 다시 엽니다. 빠른 보기 모드는 파일 전체를 메모리에 로드하지 않고 매우 큰 파일을 거의 즉시 열며, 파일을 보고 검색하고 편집할 수 있게 합니다. 자세한 내용은 [빠른 보기 모드에서 매우 큰 파일을 열고 편집하려면](../../howto/file/file_fast_view)을 참조하십시오.

**사용자 지정** 대화 상자의 [**빠른 보기** 페이지](../../dlg/customize/fast_view/index)에 있는 **빠른 보기 모드를 사용할 최소 파일 크기**보다 큰 파일은 자동으로 빠른 보기 모드로 열립니다.

문서에 저장하지 않은 편집 내용이 있으면 EmEditor는 모드를 전환하기 전에 저장할지 묻습니다. 이 명령은 제목 없는 문서에서는 사용할 수 없습니다.

## 실행하는 방법

- 기본 메뉴: **편집** \> **빠른 보기**
- [모든 명령](../tools/all_commands): **편집** \> **고급** \> **빠른 보기**
- 도구 모음: ![빠른 보기](../../images/fast_view.webp)
- 상태 표시줄: **FAST** 더블 클릭
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_FAST_VIEW (23289)
```

## 매크로

### \[JavaScript\]

```javascript
document.FastView = true;
or
document.FastView = false;
```

### \[VBScript\]

```vbscript
document.FastView = True
or
document.FastView = False
```
