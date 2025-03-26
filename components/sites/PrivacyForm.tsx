"use client";

import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    Card,
    CardHeader,
    CardDescription,
    CardContent,
} from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import Link from "next/link";

const schema = z.object({
    visibility: z.enum(["public", "hidden", "invited", "password", "jwt"]),
    password: z.string().optional(),
    secretKey: z.string().optional(),
    loginUrl: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export function PrivacyForm() {
    const {
        control,
        handleSubmit,
        register,
        watch,
        formState: { errors },
    } = useForm<FormValues>({
        resolver: zodResolver(schema),
        defaultValues: {
            visibility: "public",
        },
    });

    const visibility = watch("visibility");

    const onSubmit = (values: FormValues) => {
        console.log("Submitted:", values);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Controller
                control={control}
                name="visibility"
                render={({ field }) => (
                    <RadioGroup value={field.value} onValueChange={field.onChange} className="space-y-4">
                        <Card>
                            <CardHeader>
                                <RadioGroupItem value="public" id="public" />
                                <Label htmlFor="public" className="ml-2 text-sm font-medium">
                                    Visible to search engines
                                </Label>
                                <CardDescription className="ml-6 text-sm text-muted-foreground">
                                    Easily found by anyone.
                                </CardDescription>
                            </CardHeader>
                        </Card>

                        <Card>
                            <CardHeader>
                                <RadioGroupItem value="hidden" id="hidden" />
                                <Label htmlFor="hidden" className="ml-2 text-sm font-medium">
                                    Hidden from search engines
                                </Label>
                                <CardDescription className="ml-6 text-sm text-muted-foreground">
                                    Can still be accessed by anyone with your URL.
                                </CardDescription>
                            </CardHeader>
                        </Card>

                        <Card>
                            <CardHeader>
                                <RadioGroupItem value="invited" id="invited" />
                                <Label htmlFor="invited" className="ml-2 text-sm font-medium">
                                    Visible to invited users only
                                </Label>
                                <CardDescription className="ml-6 text-sm text-muted-foreground">
                                    Users must be invited by email and log in to view.{" "}
                                    <Link href="/settings/team" className="text-blue-600 underline">
                                        Invite & manage users
                                    </Link>
                                </CardDescription>
                            </CardHeader>
                        </Card>

                        <Card>
                            <CardHeader>
                                <RadioGroupItem value="password" id="password" />
                                <Label htmlFor="password" className="ml-2 text-sm font-medium">
                                    Requires a shared password (or secret link)
                                </Label>
                                <CardDescription className="ml-6 text-sm text-muted-foreground">
                                    Anyone with this shared password can access your site.
                                </CardDescription>
                                {visibility === "password" && (
                                    <CardContent className="ml-6 mt-2">
                                        <Input {...register("password")} placeholder="Shared Password" />
                                        <p className="text-sm text-muted-foreground mt-2">
                                            Or share a secret link: <br />
                                            https://yoursite.helpsite.com?pw=SharedPassword
                                        </p>
                                    </CardContent>
                                )}
                            </CardHeader>
                        </Card>

                        <Card>
                            <CardHeader>
                                <RadioGroupItem value="jwt" id="jwt" />
                                <Label htmlFor="jwt" className="ml-2 text-sm font-medium">
                                    Requires a JWT (JSON Web Token) for SSO
                                </Label>
                                <CardDescription className="ml-6 text-sm text-muted-foreground">
                                    Write code on your server to generate a unique JWT for each user.
                                </CardDescription>
                                {visibility === "jwt" && (
                                    <CardContent className="ml-6 mt-2 space-y-4">
                                        <div>
                                            <Label htmlFor="secretKey">Secret Key</Label>
                                            <Input {...register("secretKey")} />
                                        </div>
                                        <div>
                                            <Label htmlFor="loginUrl">Login URL (Optional)</Label>
                                            <Input {...register("loginUrl")} />
                                        </div>
                                        <p className="text-sm text-muted-foreground">
                                            If present, users will be redirected to this URL if the JWT is
                                            missing, invalid, or expired.
                                        </p>
                                    </CardContent>
                                )}
                            </CardHeader>
                        </Card>
                    </RadioGroup>
                )}
            />

            <Button type="submit" className="bg-[#3B82F6] text-white">
                Save
            </Button>
        </form>
    );
}
