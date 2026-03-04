import zod, { ZodType } from 'zod';

type JSONPrimitive = string | number | boolean | null;

interface JSONArray extends Array<JSONValue> {}

interface JSONObject { [key: string]: JSONValue | undefined }

export type JSONValue = JSONObject | JSONArray | JSONPrimitive;

const JSONPrimitive = zod.union([
  zod.string(),
  zod.number(),
  zod.boolean(),
  zod.null(),
]);

const JSONObject = zod.record(zod.string(), zod.lazy<ZodType<JSONValue>>(jsonValue));

const JSONArray = zod.array(zod.lazy<ZodType<JSONValue>>(jsonValue));

export function jsonValue(): ZodType<JSONValue> {
  return zod.union([JSONPrimitive, JSONObject, JSONArray]);
}

const RE_COMPONENT_NAME = /^[a-zA-Z$_][a-zA-Z0-9$_]*$/;

export const PostBlockComponentName = zod.string().regex(RE_COMPONENT_NAME);
export type PostBlockComponentName = zod.infer<typeof PostBlockComponentName>;

export const PostBlockComponentValue = zod.discriminatedUnion('kind', [
    zod.object({
      kind: zod.literal('const'),
      value: jsonValue(),
    }),
  ]);
  
  export type PostBlockComponentValue = zod.infer<typeof PostBlockComponentValue>;

const RE_COMPONENT_PROP_NAME = /^[a-zA-Z$_][a-zA-Z0-9$_]*$/;

export const PostBlockComponentProps = zod.record(
    zod.string().regex(RE_COMPONENT_PROP_NAME),
    PostBlockComponentValue,
  );
  
export type PostBlockComponentProps = zod.infer<typeof PostBlockComponentProps>;

export const PostBlock = zod.discriminatedUnion('type', [
    zod.object({
      type: zod.literal('text'),
      value: zod.string(),
    }),
  
    zod.object({
      type: zod.literal('image'),
      value: zod.string(),
    }),
  
    zod.object({
      type: zod.literal('youtube'),
      value: zod.string(),
    }),
  
    zod.object({
      type: zod.literal('vimeo'),
      value: zod.string(),
    }),
  
    zod.object({
      type: zod.literal('component'),
      component: PostBlockComponentName,
      props: PostBlockComponentProps,
    }),
  ]);

export const FeedPost = zod.object({
    id: zod.string(),
    slug: zod.string(),
    post: zod.string(),
    date: zod.string(),
    sort: zod.string(),
    title: zod.string(),
    video: zod.string().nullable(),
    description: zod.string(),
    icon: zod.string().nullable(),
    cover: zod.string().nullable(),
    author: zod.string(),
    data: zod.string().nullable(),
    content: zod.array(PostBlock),
  });

export type FeedPost = zod.infer<typeof FeedPost>;