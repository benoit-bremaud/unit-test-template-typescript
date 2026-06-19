import { parseLink } from "./parse-link";

describe("parseLink", () => {
  // Cas valides : balise bien formée → { href (sans protocole), text }
  it.each([
    {
      html: '<a href="https://mon-site.com">Mon site</a>',
      expected: { href: "mon-site.com", text: "Mon site" },
    },
    {
      html: '<a href="http://example.org">Example</a>',
      expected: { href: "example.org", text: "Example" },
    },
    {
      html: '<a href="https://blog.mon-site.fr">Mon blog</a>',
      expected: { href: "blog.mon-site.fr", text: "Mon blog" },
    },
  ])("should parse $html", ({ html, expected }) => {
    // arrange
    // act
    const result = parseLink(html);

    // assert
    expect(result).toEqual(expected);
  });

  it("should throw InvalidTag when the tag is malformed", () => {
    // arrange
    // act
    const act = () => parseLink("<span>Mon site</span>");

    // assert
    expect(act).toThrow("InvalidTag");
  });

  it("should throw InvalidTag when the href attribute is missing", () => {
    // arrange
    // act
    const act = () => parseLink("<a>Mon site</a>");

    // assert
    expect(act).toThrow("InvalidTag");
  });

  it("should throw InvalidTag for multiple anchor tags", () => {
    // arrange
    // act
    const act = () =>
      parseLink('<a href="https://a.com">x</a><a href="https://b.com">y</a>');

    // assert
    expect(act).toThrow("InvalidTag");
  });

  it("should throw InvalidText when the text is empty", () => {
    // arrange
    // act
    const act = () => parseLink('<a href="https://mon-site.com"></a>');

    // assert
    expect(act).toThrow("InvalidText");
  });

  it("should throw InvalidText when the text is only whitespace", () => {
    // arrange
    // act
    const act = () => parseLink('<a href="https://mon-site.com">   </a>');

    // assert
    expect(act).toThrow("InvalidText");
  });

  it("should throw InvalidHref when the href is not a valid domain", () => {
    // arrange
    // act
    const act = () => parseLink('<a href="https://invalid">Mon site</a>');

    // assert
    expect(act).toThrow("InvalidHref");
  });
});
