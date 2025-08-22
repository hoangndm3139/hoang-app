export function removeWhitespace(markdown: string) {
  if (markdown) {
    return markdown
      .replace(/<p>\s*<\/p>/g, '') // Loại bỏ thẻ <p> rỗng
      .replace(/>\s+</g, '><') // Loại bỏ khoảng trắng giữa các thẻ HTML
      .replace(/\s{2,}/g, '') // Thay thế nhiều khoảng trắng liên tiếp bằng một khoảng trắng
      .trim();
  }

  return '';
}

export function parseHTML(input?: string) {
  if (!input) return [];

  // Loại bỏ các thẻ <p> rỗng, <br>, và ký tự newline dư thừa
  const cleanedInput = input
    .replace(/<p>\s*<\/p>/g, '')
    .replace(/<\s*(br|n)\s*\/?>/gi, '')
    .replace(/\n+/g, '');

  let results = [];

  // Hàm xử lý htmlBeforeIframe để loại bỏ thẻ a có text Download
  const processHtmlBeforeIframe = (html: string) => {
    if (!html) return html;
    return html.replace(/<a[^>]*>Download<\/a>/gi, '');
  };

  // Hàm kiểm tra và xử lý PDF link
  const processPdfLink = (html: string) => {
    if (!html) return null;
    const pdfMatch = html.match(/href="([^"]*\.pdf)"/);
    return pdfMatch ? pdfMatch[1] : null;
  };

  // Hàm kiểm tra và xử lý iframe YouTube
  const processYoutubeIframe = (iframeTag: string) => {
    const srcMatch = iframeTag.match(/src="([^"]+)"/);
    if (!srcMatch) return null;

    const src = srcMatch[1].replace(/&#038;/g, '&');
    const isYoutube = src.includes('youtube.com') || src.includes('youtu.be');

    if (isYoutube) {
      return {
        iframeYoutubeTag: iframeTag,
        isYoutube: true,
      };
    }

    // Xử lý iframe thường
    const queryString = src.split('?')[1];
    const params = queryString ? queryString.split('&') : [];
    let otp = null;
    let playbackInfo = null;

    params.forEach(param => {
      const [key, ...valueParts] = param.split('=');
      const value = valueParts.join('=');
      if (key === 'otp') otp = decodeURIComponent(value);
      if (key === 'playbackInfo') playbackInfo = decodeURIComponent(value);
    });

    return {
      iframeData: otp && playbackInfo ? {otp, playbackInfo} : null,
      isYoutube: false,
    };
  };

  // Tìm tất cả các iframe
  const iframeTags = [
    ...cleanedInput.matchAll(/<iframe[^>]*>[\s\S]*?<\/iframe>/g),
  ];

  if (iframeTags.length > 0) {
    let lastIndex = 0;

    iframeTags.forEach(iframeTag => {
      const iframeTagStr = iframeTag[0];
      const iframeStartIndex = iframeTag.index;

      // Xử lý phần HTML trước iframe
      const htmlBeforeIframe = processHtmlBeforeIframe(
        cleanedInput.slice(lastIndex, iframeStartIndex).trim(),
      );

      // Xử lý PDF link nếu có
      const pdfLink = processPdfLink(htmlBeforeIframe);

      // Xử lý iframe
      const iframeResult = processYoutubeIframe(iframeTagStr);

      // Thêm kết quả vào mảng
      results.push({
        htmlBeforeIframe: htmlBeforeIframe,
        ...iframeResult,
        linkPdf: pdfLink,
      });

      lastIndex = iframeStartIndex + iframeTagStr.length;
    });

    // Xử lý phần HTML còn lại sau iframe cuối
    const remainingHtml = processHtmlBeforeIframe(
      cleanedInput.slice(lastIndex).trim(),
    );

    if (remainingHtml) {
      const pdfLink = processPdfLink(remainingHtml);
      results.push({
        htmlBeforeIframe: remainingHtml,
        iframeYoutubeTag: null,
        iframeData: null,
        isYoutube: false,
        linkPdf: pdfLink,
      });
    }
  } else {
    // Xử lý trường hợp không có iframe
    const pdfLink = processPdfLink(cleanedInput);
    results.push({
      htmlBeforeIframe: cleanedInput,
      iframeYoutubeTag: null,
      iframeData: null,
      isYoutube: false,
      linkPdf: pdfLink,
    });
  }

  // Lọc kết quả để chỉ giữ lại các item có nội dung
  return results.filter(
    result =>
      result.htmlBeforeIframe ||
      result.iframeData ||
      result.isYoutube ||
      result.iframeYoutubeTag ||
      result.linkPdf,
  );
}
